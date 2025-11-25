import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateRoomDto } from './dto/create-room.dto';
import { UpdateRoomDto } from './dto/update-room.dto';
import { Room } from './entities/room.entity';
import { RoomStatus } from '../common/enums/room-status.enum';

@Injectable()
export class RoomService {
  constructor(
    @InjectRepository(Room)
    private readonly roomRepository: Repository<Room>,
  ) {}

  async create(createRoomDto: CreateRoomDto): Promise<Room> {
    // Check if room number already exists
    const existingRoom = await this.roomRepository.findOne({
      where: { roomNumber: createRoomDto.roomNumber },
    });
    if (existingRoom) {
      throw new BadRequestException('Room number already exists');
    }

    const room = this.roomRepository.create(createRoomDto);
    return await this.roomRepository.save(room);
  }

  async findAll(): Promise<Room[]> {
    return await this.roomRepository.find({
      relations: ['restaurant', 'roomType', 'bookings'],
      order: { roomNumber: 'ASC' },
    });
  }

  async findOne(id: string): Promise<Room> {
    const room = await this.roomRepository.findOne({
      where: { id },
      relations: ['restaurant', 'roomType', 'bookings'],
    });

    if (!room) {
      throw new NotFoundException(`Room with ID ${id} not found`);
    }

    return room;
  }

  async findByRoomNumber(roomNumber: string): Promise<Room> {
    const room = await this.roomRepository.findOne({
      where: { roomNumber },
      relations: ['restaurant', 'roomType', 'bookings'],
    });

    if (!room) {
      throw new NotFoundException(`Room ${roomNumber} not found`);
    }

    return room;
  }

  async findByRestaurant(restaurantId: string): Promise<Room[]> {
    return await this.roomRepository.find({
      where: { restaurantId },
      relations: ['roomType', 'bookings'],
      order: { roomNumber: 'ASC' },
    });
  }

  async findByRoomType(roomTypeId: string): Promise<Room[]> {
    return await this.roomRepository.find({
      where: { roomTypeId },
      relations: ['restaurant', 'bookings'],
      order: { roomNumber: 'ASC' },
    });
  }

  async findByStatus(status: RoomStatus): Promise<Room[]> {
    return await this.roomRepository.find({
      where: { status },
      relations: ['restaurant', 'roomType'],
      order: { roomNumber: 'ASC' },
    });
  }

  async findAvailableRooms(restaurantId?: string): Promise<Room[]> {
    const query = this.roomRepository
      .createQueryBuilder('room')
      .where('room.status = :status', { status: RoomStatus.AVAILABLE })
      .andWhere('room.isActive = :isActive', { isActive: true });

    if (restaurantId) {
      query.andWhere('room.restaurantId = :restaurantId', { restaurantId });
    }

    query
      .leftJoinAndSelect('room.restaurant', 'restaurant')
      .leftJoinAndSelect('room.roomType', 'roomType')
      .orderBy('room.roomNumber', 'ASC');

    return await query.getMany();
  }

  async update(id: string, updateRoomDto: UpdateRoomDto): Promise<Room> {
    const room = await this.findOne(id);

    // If room number is being updated, check for duplicates
    if (updateRoomDto.roomNumber && updateRoomDto.roomNumber !== room.roomNumber) {
      const existingRoom = await this.roomRepository.findOne({
        where: { roomNumber: updateRoomDto.roomNumber },
      });
      if (existingRoom) {
        throw new BadRequestException('Room number already exists');
      }
    }

    Object.assign(room, updateRoomDto);
    return await this.roomRepository.save(room);
  }

  async updateStatus(id: string, status: RoomStatus): Promise<Room> {
    const room = await this.findOne(id);
    room.status = status;
    return await this.roomRepository.save(room);
  }

  async markAsCleaned(id: string): Promise<Room> {
    const room = await this.findOne(id);
    room.status = RoomStatus.AVAILABLE;
    room.lastCleaned = new Date();
    return await this.roomRepository.save(room);
  }

  async remove(id: string): Promise<void> {
    const room = await this.findOne(id);
    await this.roomRepository.remove(room);
  }
}