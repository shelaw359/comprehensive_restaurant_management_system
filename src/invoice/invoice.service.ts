import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { UpdateInvoiceDto } from './dto/update-invoice.dto';
import { Invoice } from './entities/invoice.entity';
import { InvoiceStatus } from '../common/enums/invoice-status.enum';

@Injectable()
export class InvoiceService {
  constructor(
    @InjectRepository(Invoice)
    private readonly invoiceRepository: Repository<Invoice>,
  ) {}

  async create(createInvoiceDto: CreateInvoiceDto): Promise<Invoice> {
    // Calculate tax if taxPercentage is provided
    if (createInvoiceDto.taxPercentage && !createInvoiceDto.tax) {
      createInvoiceDto.tax = 
        (createInvoiceDto.subtotal * createInvoiceDto.taxPercentage) / 100;
    }

    // Calculate total amount
    const totalAmount = 
      createInvoiceDto.subtotal +
      (createInvoiceDto.tax || 0) +
      (createInvoiceDto.serviceCharge || 0) +
      (createInvoiceDto.deliveryFee || 0) -
      (createInvoiceDto.discount || 0);

    createInvoiceDto.totalAmount = totalAmount;

    const invoice = this.invoiceRepository.create(createInvoiceDto);
    return await this.invoiceRepository.save(invoice);
  }

  async findAll(): Promise<Invoice[]> {
    return await this.invoiceRepository.find({
      relations: ['order', 'user', 'payment'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Invoice> {
    const invoice = await this.invoiceRepository.findOne({
      where: { id },
      relations: ['order', 'user', 'payment'],
    });

    if (!invoice) {
      throw new NotFoundException(`Invoice with ID ${id} not found`);
    }

    return invoice;
  }

  async findByInvoiceNumber(invoiceNumber: string): Promise<Invoice> {
    const invoice = await this.invoiceRepository.findOne({
      where: { invoiceNumber },
      relations: ['order', 'user', 'payment'],
    });

    if (!invoice) {
      throw new NotFoundException(`Invoice ${invoiceNumber} not found`);
    }

    return invoice;
  }

  async findByUser(userId: string): Promise<Invoice[]> {
    return await this.invoiceRepository.find({
      where: { userId },
      relations: ['order', 'payment'],
      order: { createdAt: 'DESC' },
    });
  }

  async findByOrder(orderId: string): Promise<Invoice[]> {
    return await this.invoiceRepository.find({
      where: { orderId },
      relations: ['user', 'payment'],
      order: { createdAt: 'DESC' },
    });
  }

  async findByStatus(status: InvoiceStatus): Promise<Invoice[]> {
    return await this.invoiceRepository.find({
      where: { status },
      relations: ['order', 'user', 'payment'],
      order: { createdAt: 'DESC' },
    });
  }

  async update(id: string, updateInvoiceDto: UpdateInvoiceDto): Promise<Invoice> {
    const invoice = await this.findOne(id);

    // If status is being updated to PAID, set paidAt
    if (updateInvoiceDto.status === InvoiceStatus.PAID && !invoice.paidAt) {
      updateInvoiceDto.paidAt = new Date().toISOString();
    }

    // Recalculate total if any amount fields are updated
    if (
      updateInvoiceDto.subtotal ||
      updateInvoiceDto.tax ||
      updateInvoiceDto.serviceCharge ||
      updateInvoiceDto.deliveryFee ||
      updateInvoiceDto.discount
    ) {
      const subtotal = updateInvoiceDto.subtotal || invoice.subtotal;
      const tax = updateInvoiceDto.tax || invoice.tax;
      const serviceCharge = updateInvoiceDto.serviceCharge || invoice.serviceCharge;
      const deliveryFee = updateInvoiceDto.deliveryFee || invoice.deliveryFee;
      const discount = updateInvoiceDto.discount || invoice.discount;

      updateInvoiceDto.totalAmount = 
        Number(subtotal) +
        Number(tax) +
        Number(serviceCharge) +
        Number(deliveryFee) -
        Number(discount);
    }

    Object.assign(invoice, updateInvoiceDto);
    return await this.invoiceRepository.save(invoice);
  }

  async remove(id: string): Promise<void> {
    const invoice = await this.findOne(id);
    await this.invoiceRepository.remove(invoice);
  }

  async markAsPaid(id: string): Promise<Invoice> {
    return await this.update(id, {
      status: InvoiceStatus.PAID,
      paidAt: new Date().toISOString(),
    });
  }

  async markAsOverdue(id: string): Promise<Invoice> {
    return await this.update(id, {
      status: InvoiceStatus.OVERDUE,
    });
  }

  async generateInvoiceNumber(): Promise<string> {
    const year = new Date().getFullYear();
    const count = await this.invoiceRepository.count();
    const nextNumber = (count + 1).toString().padStart(5, '0');
    return `INV-${year}-${nextNumber}`;
  }
}