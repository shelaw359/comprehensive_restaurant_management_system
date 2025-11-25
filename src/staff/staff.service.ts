import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateStaffDto } from './dto/create-staff.dto';
import { UpdateStaffDto } from './dto/update-staff.dto';
import { Staff } from './entities/staff.entity';

@Injectable()
export class StaffService {
  constructor(
    @InjectRepository(Staff)
    private staffRepository: Repository<Staff>,
  ) {}

  async create(createStaffDto: CreateStaffDto) {
    // Check if user is already staff at this restaurant
    const existing = await this.staffRepository.findOne({
      where: {
        userId: createStaffDto.userId,
        restaurantId: createStaffDto.restaurantId,
        isActive: true,
      },
    });

    if (existing) {
      throw new ConflictException('User is already a staff member at this restaurant');
    }

    const staff = this.staffRepository.create(createStaffDto);
    return await this.staffRepository.save(staff);
  }

  async findAll() {
    return await this.staffRepository.find({
      where: { isActive: true },
      relations: ['user', 'restaurant'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string) {
    const staff = await this.staffRepository.findOne({
      where: { id },
      relations: ['user', 'restaurant'],
    });

    if (!staff) {
      throw new NotFoundException('Staff member not found');
    }

    return staff;
  }

  async findByRestaurant(restaurantId: string) {
    return await this.staffRepository.find({
      where: { restaurantId, isActive: true },
      relations: ['user'],
      order: { hireDate: 'DESC' },
    });
  }

  async findByUser(userId: string) {
    return await this.staffRepository.find({
      where: { userId, isActive: true },
      relations: ['restaurant'],
    });
  }

  async update(id: string, updateStaffDto: UpdateStaffDto) {
    const staff = await this.findOne(id);
    Object.assign(staff, updateStaffDto);
    return await this.staffRepository.save(staff);
  }

  async terminate(id: string, terminationDate: string) {
    const staff = await this.findOne(id);
    staff.isActive = false;
    staff.terminationDate = new Date(terminationDate);
    return await this.staffRepository.save(staff);
  }

  async remove(id: string) {
    const staff = await this.findOne(id);
    staff.isActive = false;
    return await this.staffRepository.save(staff);
  }
}