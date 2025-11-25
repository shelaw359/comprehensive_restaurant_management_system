import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, In } from 'typeorm';
import { Notification } from './entities/notification.entity';
import { CreateNotificationDto } from './dto/create-notification.dto';
import { UpdateNotificationDto } from './dto/update-notification.dto';
import { MarkAsReadDto } from './dto/mark-as-read.dto';

@Injectable()
export class NotificationService {
  constructor(
    @InjectRepository(Notification)
    private readonly notificationRepo: Repository<Notification>,
  ) {}

  // Create notification
  async create(createDto: CreateNotificationDto): Promise<Notification> {
    const notification = this.notificationRepo.create(createDto);
    return await this.notificationRepo.save(notification);
  }

  // Get all notifications for a user
  async findAllByUser(userId: string): Promise<Notification[]> {
    return await this.notificationRepo.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });
  }

  // Get unread notifications for a user
  async findUnreadByUser(userId: string): Promise<Notification[]> {
    return await this.notificationRepo.find({
      where: { userId, isRead: false },
      order: { createdAt: 'DESC' },
    });
  }

  // Get unread count
  async getUnreadCount(userId: string): Promise<number> {
    return await this.notificationRepo.count({
      where: { userId, isRead: false },
    });
  }

  // Find one notification
  async findOne(id: string): Promise<Notification> {
    const notification = await this.notificationRepo.findOne({
      where: { id },
      relations: ['user'],
    });

    if (!notification) {
      throw new NotFoundException(`Notification with ID ${id} not found`);
    }

    return notification;
  }

  // Update notification
  async update(
    id: string,
    updateDto: UpdateNotificationDto,
  ): Promise<Notification> {
    const notification = await this.findOne(id);
    Object.assign(notification, updateDto);
    return await this.notificationRepo.save(notification);
  }

  // Mark single notification as read
  async markAsRead(id: string): Promise<Notification> {
    const notification = await this.findOne(id);
    notification.isRead = true;
    notification.readAt = new Date();
    return await this.notificationRepo.save(notification);
  }

  // Mark multiple notifications as read (bulk)
  async markMultipleAsRead(dto: MarkAsReadDto): Promise<{ affected: number }> {
    const result = await this.notificationRepo.update(
      { id: In(dto.notificationIds) },
      { isRead: true, readAt: new Date() },
    );

    return { affected: result.affected || 0 };
  }

  // Mark all as read for a user
  async markAllAsReadForUser(userId: string): Promise<{ affected: number }> {
    const result = await this.notificationRepo.update(
      { userId, isRead: false },
      { isRead: true, readAt: new Date() },
    );

    return { affected: result.affected || 0 };
  }

  // Delete notification
  async remove(id: string): Promise<void> {
    const notification = await this.findOne(id);
    await this.notificationRepo.remove(notification);
  }

  // Delete old read notifications (cleanup job)
  async deleteOldReadNotifications(days: number = 30): Promise<number> {
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - days);

    const result = await this.notificationRepo
      .createQueryBuilder()
      .delete()
      .where('isRead = :isRead', { isRead: true })
      .andWhere('readAt < :cutoffDate', { cutoffDate })
      .execute();

    return result.affected || 0;
  }
}