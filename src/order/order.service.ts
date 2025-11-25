import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderDto } from './dto/update-order.dto';
import { Order } from './entities/order.entity';
import { OrderStatus } from '../common/enums';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,
  ) {}

  async create(createOrderDto: CreateOrderDto) {
    // Generate order number
    const date = new Date();
    const dateStr = date.toISOString().split('T')[0].replace(/-/g, '');
    const count = await this.orderRepository.count();
    const orderNumber = `ORD-${dateStr}-${String(count + 1).padStart(4, '0')}`;

    // Calculate totals (simplified - you'll need to fetch menu item prices)
    // For now, we'll calculate this in the order_menu_item service
    const subtotal = 0; // TODO: Calculate from items
    const tax = subtotal * 0.16; // 16% tax (Kenya VAT)
    const deliveryFee = createOrderDto.orderType === 'delivery' ? 200 : 0;
    const total = subtotal + tax + deliveryFee;

    const order = this.orderRepository.create({
      ...createOrderDto,
      orderNumber,
      subtotal,
      tax,
      deliveryFee,
      total,
      status: OrderStatus.PENDING,
    });

    // Note: items will be saved separately in OrderMenuItem service
    delete (order as any).items;

    return await this.orderRepository.save(order);
  }

  async findAll() {
    return await this.orderRepository.find({
      relations: ['user', 'restaurant', 'table'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string) {
    const order = await this.orderRepository.findOne({
      where: { id },
      relations: ['user', 'restaurant', 'table'],
    });

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return order;
  }

  async findByUser(userId: string) {
    return await this.orderRepository.find({
      where: { userId },
      relations: ['restaurant'],
      order: { createdAt: 'DESC' },
    });
  }

  async findByRestaurant(restaurantId: string, status?: OrderStatus) {
    const query = this.orderRepository
      .createQueryBuilder('order')
      .leftJoinAndSelect('order.user', 'user')
      .leftJoinAndSelect('order.table', 'table')
      .where('order.restaurantId = :restaurantId', { restaurantId });

    if (status) {
      query.andWhere('order.status = :status', { status });
    }

    return await query
      .orderBy('order.createdAt', 'DESC')
      .getMany();
  }

  async update(id: string, updateOrderDto: UpdateOrderDto) {
    const order = await this.findOne(id);
    Object.assign(order, updateOrderDto);
    return await this.orderRepository.save(order);
  }

  async updateStatus(id: string, status: OrderStatus) {
    const order = await this.findOne(id);

    // Set completedAt when order is completed
    if (status === OrderStatus.COMPLETED && !order.completedAt) {
      order.completedAt = new Date();
    }

    order.status = status;
    return await this.orderRepository.save(order);
  }

  async cancel(id: string) {
    const order = await this.findOne(id);

    if (order.status === OrderStatus.COMPLETED || order.status === OrderStatus.DELIVERED) {
      throw new BadRequestException('Cannot cancel a completed or delivered order');
    }

    order.status = OrderStatus.CANCELLED;
    return await this.orderRepository.save(order);
  }

  async remove(id: string) {
    const order = await this.findOne(id);
    return await this.orderRepository.remove(order);
  }

  async updateTotals(id: string, subtotal: number) {
    const order = await this.findOne(id);
    order.subtotal = subtotal;
    order.tax = subtotal * 0.16; // 16% VAT
    order.total = order.subtotal + order.tax + order.deliveryFee - order.discount;
    return await this.orderRepository.save(order);
  }
}