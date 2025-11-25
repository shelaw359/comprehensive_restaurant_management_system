import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateDeliveryDto } from './dto/create-delivery.dto';
import { UpdateDeliveryDto } from './dto/update-delivery.dto';
import { Delivery } from './entities/delivery.entity';
import { DeliveryStatus } from '../common/enums/delivery-status.enum';

@Injectable()
export class DeliveryService {
  constructor(
    @InjectRepository(Delivery)
    private readonly deliveryRepository: Repository<Delivery>,
  ) {}

  async create(createDeliveryDto: CreateDeliveryDto): Promise<Delivery> {
    const delivery = this.deliveryRepository.create(createDeliveryDto);
    return await this.deliveryRepository.save(delivery);
  }

  async findAll(): Promise<Delivery[]> {
    return await this.deliveryRepository.find({
      relations: ['order', 'driver', 'deliveryAddress'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Delivery> {
    const delivery = await this.deliveryRepository.findOne({
      where: { id },
      relations: ['order', 'driver', 'deliveryAddress'],
    });

    if (!delivery) {
      throw new NotFoundException(`Delivery with ID ${id} not found`);
    }

    return delivery;
  }

  async findByOrder(orderId: string): Promise<Delivery> {
    const delivery = await this.deliveryRepository.findOne({
      where: { orderId },
      relations: ['driver', 'deliveryAddress'],
    });

    if (!delivery) {
      throw new NotFoundException(`Delivery for order ${orderId} not found`);
    }

    return delivery;
  }

  async findByDriver(driverId: string): Promise<Delivery[]> {
    return await this.deliveryRepository.find({
      where: { driverId },
      relations: ['order', 'deliveryAddress'],
      order: { createdAt: 'DESC' },
    });
  }

  async findByStatus(status: DeliveryStatus): Promise<Delivery[]> {
    return await this.deliveryRepository.find({
      where: { status },
      relations: ['order', 'driver', 'deliveryAddress'],
      order: { createdAt: 'DESC' },
    });
  }

  async findActiveDeliveries(): Promise<Delivery[]> {
    return await this.deliveryRepository
      .createQueryBuilder('delivery')
      .where('delivery.status IN (:...statuses)', {
        statuses: [
          DeliveryStatus.ASSIGNED,
          DeliveryStatus.PICKED_UP,
          DeliveryStatus.IN_TRANSIT,
        ],
      })
      .leftJoinAndSelect('delivery.order', 'order')
      .leftJoinAndSelect('delivery.driver', 'driver')
      .leftJoinAndSelect('delivery.deliveryAddress', 'deliveryAddress')
      .orderBy('delivery.createdAt', 'DESC')
      .getMany();
  }

  async update(id: string, updateDeliveryDto: UpdateDeliveryDto): Promise<Delivery> {
    const delivery = await this.findOne(id);

    // Auto-set pickup time when status changes to PICKED_UP
    if (
      updateDeliveryDto.status === DeliveryStatus.PICKED_UP &&
      !delivery.pickupTime
    ) {
      updateDeliveryDto.pickupTime = new Date().toISOString();
    }

    // Auto-set actual delivery time when status changes to DELIVERED
    if (
      updateDeliveryDto.status === DeliveryStatus.DELIVERED &&
      !delivery.actualDeliveryTime
    ) {
      updateDeliveryDto.actualDeliveryTime = new Date().toISOString();
    }

    Object.assign(delivery, updateDeliveryDto);
    return await this.deliveryRepository.save(delivery);
  }

  async assignDriver(id: string, driverId: string): Promise<Delivery> {
    return await this.update(id, {
      driverId,
      status: DeliveryStatus.ASSIGNED,
    });
  }

  async markAsPickedUp(id: string): Promise<Delivery> {
    return await this.update(id, {
      status: DeliveryStatus.PICKED_UP,
      pickupTime: new Date().toISOString(),
    });
  }

  async markAsInTransit(id: string): Promise<Delivery> {
    return await this.update(id, {
      status: DeliveryStatus.IN_TRANSIT,
    });
  }

  async markAsDelivered(id: string, driverNotes?: string): Promise<Delivery> {
    return await this.update(id, {
      status: DeliveryStatus.DELIVERED,
      actualDeliveryTime: new Date().toISOString(),
      driverNotes,
    });
  }

  async markAsFailed(id: string, driverNotes: string): Promise<Delivery> {
    return await this.update(id, {
      status: DeliveryStatus.FAILED,
      driverNotes,
    });
  }

  async addCustomerFeedback(
    id: string,
    rating: number,
    feedback?: string,
  ): Promise<Delivery> {
    if (rating < 1 || rating > 5) {
      throw new BadRequestException('Rating must be between 1 and 5');
    }

    return await this.update(id, {
      customerRating: rating,
      customerFeedback: feedback,
    });
  }

  async remove(id: string): Promise<void> {
    const delivery = await this.findOne(id);
    await this.deliveryRepository.remove(delivery);
  }
}