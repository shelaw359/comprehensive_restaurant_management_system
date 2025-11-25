import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateRoomTypeDto } from './dto/create-room-type.dto';
import { UpdateRoomTypeDto } from './dto/update-room-type.dto';
import { RoomType } from './entities/room-type.entity';

@Injectable()
export class RoomTypeService {
  constructor(
    @InjectRepository(RoomType)
    private readonly roomTypeRepository: Repository<RoomType>,
  ) {}

  async create(createRoomTypeDto: CreateRoomTypeDto): Promise<RoomType> {
    const roomType = this.roomTypeRepository.create(createRoomTypeDto);
    return await this.roomTypeRepository.save(roomType);
  }

  async findAll(): Promise<RoomType[]> {
    return await this.roomTypeRepository.find({
      relations: ['restaurant', 'rooms'],
      order: { typeName: 'ASC' },
    });
  }

  async findOne(id: string): Promise<RoomType> {
    const roomType = await this.roomTypeRepository.findOne({
      where: { id },
      relations: ['restaurant', 'rooms'],
    });

    if (!roomType) {
      throw new NotFoundException(`Room type with ID ${id} not found`);
    }

    return roomType;
  }

  async findByRestaurant(restaurantId: string): Promise<RoomType[]> {
    return await this.roomTypeRepository.find({
      where: { restaurantId },
      relations: ['rooms'],
      order: { typeName: 'ASC' },
    });
  }

  async findActiveByRestaurant(restaurantId: string): Promise<RoomType[]> {
    return await this.roomTypeRepository.find({
      where: { 
        restaurantId,
        isActive: true,
      },
      relations: ['rooms'],
      order: { basePrice: 'ASC' },
    });
  }

  async update(id: string, updateRoomTypeDto: UpdateRoomTypeDto): Promise<RoomType> {
    const roomType = await this.findOne(id);
    Object.assign(roomType, updateRoomTypeDto);
    return await this.roomTypeRepository.save(roomType);
  }

  async remove(id: string): Promise<void> {
    const roomType = await this.findOne(id);
    await this.roomTypeRepository.remove(roomType);
  }
}