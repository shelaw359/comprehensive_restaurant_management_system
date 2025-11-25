import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateTableDto } from './dto/create-table.dto';
import { UpdateTableDto } from './dto/update-table.dto';
import { Table } from './entities/table.entity';

@Injectable()
export class TableService {
  constructor(
    @InjectRepository(Table)
    private tableRepository: Repository<Table>,
  ) {}

  async create(createTableDto: CreateTableDto) {
    const existing = await this.tableRepository.findOne({
      where: {
        tableNumber: createTableDto.tableNumber,
        restaurantId: createTableDto.restaurantId,
      },
    });

    if (existing) {
      throw new ConflictException('Table number already exists in this restaurant');
    }

    const table = this.tableRepository.create(createTableDto);
    return await this.tableRepository.save(table);
  }

  async findAll() {
    return await this.tableRepository.find({
      where: { isActive: true },
      relations: ['restaurant'],
      order: { tableNumber: 'ASC' },
    });
  }

  async findOne(id: string) {
    const table = await this.tableRepository.findOne({
      where: { id },
      relations: ['restaurant'],
    });

    if (!table) {
      throw new NotFoundException('Table not found');
    }

    return table;
  }

  async findByRestaurant(restaurantId: string) {
    return await this.tableRepository.find({
      where: { restaurantId, isActive: true },
      order: { tableNumber: 'ASC' },
    });
  }

  async findAvailableTables(restaurantId: string, capacity?: number) {
    const query = this.tableRepository
      .createQueryBuilder('table')
      .where('table.restaurantId = :restaurantId', { restaurantId })
      .andWhere('table.isActive = 1')
      .andWhere('table.status = :status', { status: 'available' });

    if (capacity) {
      query.andWhere('table.capacity >= :capacity', { capacity });
    }

    return await query.orderBy('table.capacity', 'ASC').getMany();
  }

  async updateStatus(id: string, status: 'available' | 'occupied' | 'reserved' | 'maintenance') {
    const table = await this.findOne(id);
    table.status = status;
    return await this.tableRepository.save(table);
  }

  async update(id: string, updateTableDto: UpdateTableDto) {
    const table = await this.findOne(id);
    Object.assign(table, updateTableDto);
    return await this.tableRepository.save(table);
  }

  async remove(id: string) {
    const table = await this.findOne(id);
    table.isActive = false;
    return await this.tableRepository.save(table);
  }
}