import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateRoomBookingDto } from './dto/create-room-booking.dto';
import { UpdateRoomBookingDto } from './dto/update-room-booking.dto';
import { RoomBooking } from './entities/room-booking.entity';
import { RoomBookingStatus } from '../common/enums/room-booking-status.enum';

@Injectable()
export class RoomBookingService {
  constructor(
    @InjectRepository(RoomBooking)
    private readonly roomBookingRepository: Repository<RoomBooking>,
  ) {}

  async create(createRoomBookingDto: CreateRoomBookingDto): Promise<RoomBooking> {
    // TODO: Add room availability check here
    const roomBooking = this.roomBookingRepository.create(createRoomBookingDto);
    return await this.roomBookingRepository.save(roomBooking);
  }

  async findAll(): Promise<RoomBooking[]> {
    return await this.roomBookingRepository.find({
      relations: ['room', 'user'],
      order: { checkInDate: 'DESC' },
    });
  }

  async findOne(id: string): Promise<RoomBooking> {
    const roomBooking = await this.roomBookingRepository.findOne({
      where: { id },
      relations: ['room', 'user'],
    });

    if (!roomBooking) {
      throw new NotFoundException(`Room booking with ID ${id} not found`);
    }

    return roomBooking;
  }

  async findByRoom(roomId: string): Promise<RoomBooking[]> {
    return await this.roomBookingRepository.find({
      where: { roomId },
      relations: ['user'],
      order: { checkInDate: 'DESC' },
    });
  }

  async findByUser(userId: string): Promise<RoomBooking[]> {
    return await this.roomBookingRepository.find({
      where: { userId },
      relations: ['room'],
      order: { checkInDate: 'DESC' },
    });
  }

  async findByStatus(status: RoomBookingStatus): Promise<RoomBooking[]> {
    return await this.roomBookingRepository.find({
      where: { status },
      relations: ['room', 'user'],
      order: { checkInDate: 'DESC' },
    });
  }

  async findUpcoming(): Promise<RoomBooking[]> {
    const today = new Date();
    return await this.roomBookingRepository
      .createQueryBuilder('booking')
      .where('booking.checkInDate >= :today', { today })
      .andWhere('booking.status IN (:...statuses)', {
        statuses: [RoomBookingStatus.CONFIRMED, RoomBookingStatus.PENDING],
      })
      .leftJoinAndSelect('booking.room', 'room')
      .leftJoinAndSelect('booking.user', 'user')
      .orderBy('booking.checkInDate', 'ASC')
      .getMany();
  }

  async findCurrentGuests(): Promise<RoomBooking[]> {
    return await this.roomBookingRepository.find({
      where: { status: RoomBookingStatus.CHECKED_IN },
      relations: ['room', 'user'],
      order: { checkOutDate: 'ASC' },
    });
  }

  async update(id: string, updateRoomBookingDto: UpdateRoomBookingDto): Promise<RoomBooking> {
    const roomBooking = await this.findOne(id);
    Object.assign(roomBooking, updateRoomBookingDto);
    return await this.roomBookingRepository.save(roomBooking);
  }

  async checkIn(id: string): Promise<RoomBooking> {
    const roomBooking = await this.findOne(id);
    
    if (roomBooking.status !== RoomBookingStatus.CONFIRMED) {
      throw new BadRequestException('Only confirmed bookings can be checked in');
    }

    roomBooking.status = RoomBookingStatus.CHECKED_IN;
    roomBooking.actualCheckIn = new Date();
    return await this.roomBookingRepository.save(roomBooking);
  }

  async checkOut(id: string): Promise<RoomBooking> {
    const roomBooking = await this.findOne(id);
    
    if (roomBooking.status !== RoomBookingStatus.CHECKED_IN) {
      throw new BadRequestException('Only checked-in bookings can be checked out');
    }

    roomBooking.status = RoomBookingStatus.CHECKED_OUT;
    roomBooking.actualCheckOut = new Date();
    return await this.roomBookingRepository.save(roomBooking);
  }

  async cancel(id: string): Promise<RoomBooking> {
    const roomBooking = await this.findOne(id);
    
    if (roomBooking.status === RoomBookingStatus.CHECKED_OUT) {
      throw new BadRequestException('Cannot cancel completed bookings');
    }

    roomBooking.status = RoomBookingStatus.CANCELLED;
    return await this.roomBookingRepository.save(roomBooking);
  }

  async remove(id: string): Promise<void> {
    const roomBooking = await this.findOne(id);
    await this.roomBookingRepository.remove(roomBooking);
  }
}