import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ActivityLog } from './entities/activity-log.entity';
import { CreateActivityLogDto } from './dto/create-activity-log.dto';
import { UpdateActivityLogDto } from './dto/update-activity-log.dto';
import { ActivityAction } from '../common/enums/activity-action.enum';

@Injectable()
export class ActivityLogService {
  constructor(
    @InjectRepository(ActivityLog)
    private readonly activityLogRepo: Repository<ActivityLog>,
  ) {}

  // Log activity
  async create(createDto: CreateActivityLogDto): Promise<ActivityLog> {
    const log = this.activityLogRepo.create(createDto);
    return await this.activityLogRepo.save(log);
  }

  // Get all logs
  async findAll(): Promise<ActivityLog[]> {
    return await this.activityLogRepo.find({
      relations: ['user'],
      order: { createdAt: 'DESC' },
      take: 100, // Limit to last 100 logs
    });
  }

  // Get logs by user
  async findByUser(userId: string): Promise<ActivityLog[]> {
    return await this.activityLogRepo.find({
      where: { userId },
      relations: ['user'],
      order: { createdAt: 'DESC' },
    });
  }

  // Get logs by entity
  async findByEntity(
    entityType: string,
    entityId: string,
  ): Promise<ActivityLog[]> {
    return await this.activityLogRepo.find({
      where: { entityType, entityId },
      relations: ['user'],
      order: { createdAt: 'DESC' },
    });
  }

  // Find one log
  async findOne(id: string): Promise<ActivityLog> {
    const log = await this.activityLogRepo.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!log) {
      throw new NotFoundException(`Activity log with ID ${id} not found`);
    }

    return log;
  }

  // Update log (rarely used)
  async update(
    id: string,
    updateDto: UpdateActivityLogDto,
  ): Promise<ActivityLog> {
    const log = await this.findOne(id);
    Object.assign(log, updateDto);
    return await this.activityLogRepo.save(log);
  }

  // Delete log
  async remove(id: string): Promise<void> {
    const log = await this.findOne(id);
    await this.activityLogRepo.remove(log);
  }

  // Helper: Log activity with request context
  async logActivity(
    userId: string | null,
    action: ActivityAction,
    entityType: string,
    entityId: string | null,
    description: string,
    ipAddress?: string,
    metadata?: Record<string, any>,
  ): Promise<ActivityLog> {
    return await this.create({
      userId: userId || undefined,           // ← Convert null to undefined
      action: action,                        // ← Proper type
      entityType,
      entityId: entityId || undefined,       // ← Convert null to undefined
      description,
      ipAddress,
      metadata: metadata ? JSON.stringify(metadata) : undefined, // ← Convert to string
    });
  }

  // Delete old logs (cleanup job)
  async deleteOldLogs(days: number = 90): Promise<number> {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    const result = await this.activityLogRepo
      .createQueryBuilder()
      .delete()
      .where('createdAt < :cutoffDate', { cutoffDate })
      .execute();

    return result.affected || 0;
  }
}