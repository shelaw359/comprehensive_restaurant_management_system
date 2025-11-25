import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateInventoryItemDto } from './dto/create-inventory-item.dto';
import { UpdateInventoryItemDto } from './dto/update-inventory-item.dto';
import { InventoryItem } from './entities/inventory-item.entity';
import { InventoryCategory } from '../common/enums/inventory-category.enum';

@Injectable()
export class InventoryItemService {
  constructor(
    @InjectRepository(InventoryItem)
    private readonly inventoryItemRepository: Repository<InventoryItem>,
  ) {}

  async create(createInventoryItemDto: CreateInventoryItemDto): Promise<InventoryItem> {
    // Check if SKU already exists
    const existingSku = await this.inventoryItemRepository.findOne({
      where: { sku: createInventoryItemDto.sku },
    });
    if (existingSku) {
      throw new BadRequestException('SKU already exists');
    }

    const inventoryItem = this.inventoryItemRepository.create(createInventoryItemDto);
    return await this.inventoryItemRepository.save(inventoryItem);
  }

  async findAll(): Promise<InventoryItem[]> {
    return await this.inventoryItemRepository.find({
      relations: ['restaurant', 'supplier', 'stockTransactions'],
      order: { itemName: 'ASC' },
    });
  }

  async findOne(id: string): Promise<InventoryItem> {
    const inventoryItem = await this.inventoryItemRepository.findOne({
      where: { id },
      relations: ['restaurant', 'supplier', 'stockTransactions'],
    });

    if (!inventoryItem) {
      throw new NotFoundException(`Inventory item with ID ${id} not found`);
    }

    return inventoryItem;
  }

  async findBySku(sku: string): Promise<InventoryItem> {
    const inventoryItem = await this.inventoryItemRepository.findOne({
      where: { sku },
      relations: ['restaurant', 'supplier', 'stockTransactions'],
    });

    if (!inventoryItem) {
      throw new NotFoundException(`Inventory item with SKU ${sku} not found`);
    }

    return inventoryItem;
  }

  async findByRestaurant(restaurantId: string): Promise<InventoryItem[]> {
    return await this.inventoryItemRepository.find({
      where: { restaurantId },
      relations: ['supplier'],
      order: { itemName: 'ASC' },
    });
  }

  async findBySupplier(supplierId: string): Promise<InventoryItem[]> {
    return await this.inventoryItemRepository.find({
      where: { supplierId },
      relations: ['restaurant'],
      order: { itemName: 'ASC' },
    });
  }

  async findByCategory(category: InventoryCategory): Promise<InventoryItem[]> {
    return await this.inventoryItemRepository.find({
      where: { category },
      relations: ['restaurant', 'supplier'],
      order: { itemName: 'ASC' },
    });
  }

  async findLowStock(restaurantId?: string): Promise<InventoryItem[]> {
    const query = this.inventoryItemRepository
      .createQueryBuilder('item')
      .where('item.currentStock <= item.minimumStock')
      .andWhere('item.isActive = :isActive', { isActive: true });

    if (restaurantId) {
      query.andWhere('item.restaurantId = :restaurantId', { restaurantId });
    }

    query
      .leftJoinAndSelect('item.restaurant', 'restaurant')
      .leftJoinAndSelect('item.supplier', 'supplier')
      .orderBy('item.currentStock', 'ASC');

    return await query.getMany();
  }

  async findOutOfStock(restaurantId?: string): Promise<InventoryItem[]> {
    const query = this.inventoryItemRepository
      .createQueryBuilder('item')
      .where('item.currentStock = 0')
      .andWhere('item.isActive = :isActive', { isActive: true });

    if (restaurantId) {
      query.andWhere('item.restaurantId = :restaurantId', { restaurantId });
    }

    query
      .leftJoinAndSelect('item.restaurant', 'restaurant')
      .leftJoinAndSelect('item.supplier', 'supplier')
      .orderBy('item.itemName', 'ASC');

    return await query.getMany();
  }

  async update(id: string, updateInventoryItemDto: UpdateInventoryItemDto): Promise<InventoryItem> {
    const inventoryItem = await this.findOne(id);

    // If SKU is being updated, check for duplicates
    if (updateInventoryItemDto.sku && updateInventoryItemDto.sku !== inventoryItem.sku) {
      const existingSku = await this.inventoryItemRepository.findOne({
        where: { sku: updateInventoryItemDto.sku },
      });
      if (existingSku) {
        throw new BadRequestException('SKU already exists');
      }
    }

    Object.assign(inventoryItem, updateInventoryItemDto);
    return await this.inventoryItemRepository.save(inventoryItem);
  }

  async updateStock(id: string, quantity: number): Promise<InventoryItem> {
    const inventoryItem = await this.findOne(id);
    inventoryItem.currentStock = quantity;
    return await this.inventoryItemRepository.save(inventoryItem);
  }

  async adjustStock(id: string, adjustment: number): Promise<InventoryItem> {
    const inventoryItem = await this.findOne(id);
    inventoryItem.currentStock = Number(inventoryItem.currentStock) + adjustment;
    
    if (inventoryItem.currentStock < 0) {
      throw new BadRequestException('Stock cannot be negative');
    }

    return await this.inventoryItemRepository.save(inventoryItem);
  }

  async remove(id: string): Promise<void> {
    const inventoryItem = await this.findOne(id);
    await this.inventoryItemRepository.remove(inventoryItem);
  }
}