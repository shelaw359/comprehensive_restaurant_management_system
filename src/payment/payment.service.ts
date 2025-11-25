import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { UpdatePaymentDto } from './dto/update-payment.dto';
import { Payment } from './entities/payment.entity';
import { PaymentStatus } from '../common/enums';

@Injectable()
export class PaymentService {
  constructor(
    @InjectRepository(Payment)
    private paymentRepository: Repository<Payment>,
  ) {}

  async create(createPaymentDto: CreatePaymentDto) {
    // Generate payment number
    const date = new Date();
    const dateStr = date.toISOString().split('T')[0].replace(/-/g, '');
    const count = await this.paymentRepository.count();
    const paymentNumber = `PAY-${dateStr}-${String(count + 1).padStart(4, '0')}`;

    const payment = this.paymentRepository.create({
      ...createPaymentDto,
      paymentNumber,
      status: PaymentStatus.PENDING,
    });

    return await this.paymentRepository.save(payment);
  }

  async findAll() {
    return await this.paymentRepository.find({
      relations: ['order', 'user'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string) {
    const payment = await this.paymentRepository.findOne({
      where: { id },
      relations: ['order', 'user'],
    });

    if (!payment) {
      throw new NotFoundException('Payment not found');
    }

    return payment;
  }

  async findByOrder(orderId: string) {
    return await this.paymentRepository.find({
      where: { orderId },
      relations: ['user'],
      order: { createdAt: 'DESC' },
    });
  }

  async findByUser(userId: string) {
    return await this.paymentRepository.find({
      where: { userId },
      relations: ['order'],
      order: { createdAt: 'DESC' },
    });
  }

  async update(id: string, updatePaymentDto: UpdatePaymentDto) {
    const payment = await this.findOne(id);
    Object.assign(payment, updatePaymentDto);
    return await this.paymentRepository.save(payment);
  }

  async updateStatus(
    id: string,
    status: PaymentStatus,
    transactionReference?: string,
    paymentGatewayResponse?: string,
  ) {
    const payment = await this.findOne(id);

    if (payment.status === PaymentStatus.COMPLETED) {
      throw new BadRequestException('Cannot modify a completed payment');
    }

    payment.status = status;

    if (status === PaymentStatus.COMPLETED) {
      payment.paidAt = new Date();
    }

    if (transactionReference) {
      payment.transactionReference = transactionReference;
    }

    if (paymentGatewayResponse) {
      payment.paymentGatewayResponse = paymentGatewayResponse;
    }

    return await this.paymentRepository.save(payment);
  }

  async refund(id: string) {
    const payment = await this.findOne(id);

    if (payment.status !== PaymentStatus.COMPLETED) {
      throw new BadRequestException('Only completed payments can be refunded');
    }

    payment.status = PaymentStatus.REFUNDED;
    return await this.paymentRepository.save(payment);
  }

  async remove(id: string) {
    const payment = await this.findOne(id);
    return await this.paymentRepository.remove(payment);
  }
}