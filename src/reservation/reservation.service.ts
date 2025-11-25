import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateReservationDto } from './dto/create-reservation.dto';
import { UpdateReservationDto } from './dto/update-reservation.dto';
import { Reservation } from './entities/reservation.entity';
import { ReservationStatus } from '../common/enums';

@Injectable()
export class ReservationService {
  constructor(
    @InjectRepository(Reservation)
    private reservationRepository: Repository<Reservation>,
  ) {}

  async create(createReservationDto: CreateReservationDto) {
    // Generate reservation number
    const date = new Date();
    const dateStr = date.toISOString().split('T')[0].replace(/-/g, '');
    const count = await this.reservationRepository.count();
    const reservationNumber = `RES-${dateStr}-${String(count + 1).padStart(4, '0')}`;

    const reservation = this.reservationRepository.create({
      ...createReservationDto,
      reservationNumber,
      status: ReservationStatus.PENDING,
    });

    return await this.reservationRepository.save(reservation);
  }

  async findAll() {
    return await this.reservationRepository.find({
      relations: ['user', 'restaurant', 'table'],
      order: { reservationDate: 'DESC', reservationTime: 'DESC' },
    });
  }

  async findOne(id: string) {
    const reservation = await this.reservationRepository.findOne({
      where: { id },
      relations: ['user', 'restaurant', 'table'],
    });

    if (!reservation) {
      throw new NotFoundException('Reservation not found');
    }

    return reservation;
  }

  async findByUser(userId: string) {
    return await this.reservationRepository.find({
      where: { userId },
      relations: ['restaurant', 'table'],
      order: { reservationDate: 'DESC', reservationTime: 'DESC' },
    });
  }

  async findByRestaurant(restaurantId: string, date?: string) {
    const query = this.reservationRepository
      .createQueryBuilder('reservation')
      .leftJoinAndSelect('reservation.user', 'user')
      .leftJoinAndSelect('reservation.table', 'table')
      .where('reservation.restaurantId = :restaurantId', { restaurantId });

    if (date) {
      query.andWhere('reservation.reservationDate = :date', { date });
    }

    return await query
      .orderBy('reservation.reservationDate', 'ASC')
      .addOrderBy('reservation.reservationTime', 'ASC')
      .getMany();
  }

  async update(id: string, updateReservationDto: UpdateReservationDto) {
    const reservation = await this.findOne(id);
    Object.assign(reservation, updateReservationDto);
    return await this.reservationRepository.save(reservation);
  }

  async updateStatus(id: string, status: ReservationStatus) {
    const reservation = await this.findOne(id);
    
    // Validate status transitions
    if (reservation.status === ReservationStatus.COMPLETED && status !== ReservationStatus.COMPLETED) {
      throw new BadRequestException('Cannot change status of a completed reservation');
    }

    reservation.status = status;
    return await this.reservationRepository.save(reservation);
  }

  async cancel(id: string) {
    const reservation = await this.findOne(id);
    
    if (reservation.status === ReservationStatus.COMPLETED) {
      throw new BadRequestException('Cannot cancel a completed reservation');
    }

    reservation.status = ReservationStatus.CANCELLED;
    return await this.reservationRepository.save(reservation);
  }

  async remove(id: string) {
    const reservation = await this.findOne(id);
    return await this.reservationRepository.remove(reservation);
  }
}