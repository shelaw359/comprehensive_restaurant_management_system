import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateSupplierDto } from './dto/create-supplier.dto';
import { UpdateSupplierDto } from './dto/update-supplier.dto';
import { Supplier } from './entities/supplier.entity';
import { SupplierStatus } from '../common/enums/supplier-status.enum';

@Injectable()
export class SupplierService {
  constructor(
    @InjectRepository(Supplier)
    private readonly supplierRepository: Repository<Supplier>,
  ) {}

  async create(createSupplierDto: CreateSupplierDto): Promise<Supplier> {
    // Check if email already exists
    const existingEmail = await this.supplierRepository.findOne({
      where: { email: createSupplierDto.email },
    });
    if (existingEmail) {
      throw new BadRequestException('Supplier email already exists');
    }

    const supplier = this.supplierRepository.create(createSupplierDto);
    return await this.supplierRepository.save(supplier);
  }

  async findAll(): Promise<Supplier[]> {
    return await this.supplierRepository.find({
      relations: ['address', 'inventoryItems'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Supplier> {
    const supplier = await this.supplierRepository.findOne({
      where: { id },
      relations: ['address', 'inventoryItems'],
    });

    if (!supplier) {
      throw new NotFoundException(`Supplier with ID ${id} not found`);
    }

    return supplier;
  }

  async findByStatus(status: SupplierStatus): Promise<Supplier[]> {
    return await this.supplierRepository.find({
      where: { status },
      relations: ['address'],
      order: { supplierName: 'ASC' },
    });
  }

  async findByEmail(email: string): Promise<Supplier> {
    const supplier = await this.supplierRepository.findOne({
      where: { email },
      relations: ['address', 'inventoryItems'],
    });

    if (!supplier) {
      throw new NotFoundException(`Supplier with email ${email} not found`);
    }

    return supplier;
  }

  async findActiveSuppliers(): Promise<Supplier[]> {
    return await this.supplierRepository.find({
      where: { status: SupplierStatus.ACTIVE },
      relations: ['address'],
      order: { supplierName: 'ASC' },
    });
  }

  async update(id: string, updateSupplierDto: UpdateSupplierDto): Promise<Supplier> {
    const supplier = await this.findOne(id);

    // If email is being updated, check for duplicates
    if (updateSupplierDto.email && updateSupplierDto.email !== supplier.email) {
      const existingEmail = await this.supplierRepository.findOne({
        where: { email: updateSupplierDto.email },
      });
      if (existingEmail) {
        throw new BadRequestException('Supplier email already exists');
      }
    }

    Object.assign(supplier, updateSupplierDto);
    return await this.supplierRepository.save(supplier);
  }

  async updateRating(id: string, rating: number): Promise<Supplier> {
    if (rating < 0 || rating > 5) {
      throw new BadRequestException('Rating must be between 0 and 5');
    }

    const supplier = await this.findOne(id);
    supplier.rating = rating;
    return await this.supplierRepository.save(supplier);
  }

  async updateStatus(id: string, status: SupplierStatus): Promise<Supplier> {
    const supplier = await this.findOne(id);
    supplier.status = status;
    return await this.supplierRepository.save(supplier);
  }

  async remove(id: string): Promise<void> {
    const supplier = await this.findOne(id);
    await this.supplierRepository.remove(supplier);
  }
}