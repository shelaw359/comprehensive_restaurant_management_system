import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateStockTransactionDto } from './dto/create-stock-transaction.dto';
import { UpdateStockTransactionDto } from './dto/update-stock-transaction.dto';
import { StockTransaction } from './entities/stock-transaction.entity';
import { TransactionType } from '../common/enums/transaction-type.enum';

@Injectable()
export class StockTransactionService {
  constructor(
    @InjectRepository(StockTransaction)
    private readonly stockTransactionRepository: Repository<StockTransaction>,
  ) {}

  async create(createStockTransactionDto: CreateStockTransactionDto): Promise<StockTransaction> {
    // Calculate total cost if not provided
    if (!createStockTransactionDto.totalCost && createStockTransactionDto.unitCost) {
      createStockTransactionDto.totalCost = 
        createStockTransactionDto.quantity * createStockTransactionDto.unitCost;
    }

    const stockTransaction = this.stockTransactionRepository.create(createStockTransactionDto);
    return await this.stockTransactionRepository.save(stockTransaction);
  }

  async findAll(): Promise<StockTransaction[]> {
    return await this.stockTransactionRepository.find({
      relations: ['inventoryItem', 'supplier', 'performedBy'],
      order: { transactionDate: 'DESC' },
    });
  }

  async findOne(id: string): Promise<StockTransaction> {
    const stockTransaction = await this.stockTransactionRepository.findOne({
      where: { id },
      relations: ['inventoryItem', 'supplier', 'performedBy'],
    });

    if (!stockTransaction) {
      throw new NotFoundException(`Stock transaction with ID ${id} not found`);
    }

    return stockTransaction;
  }

  async findByInventoryItem(inventoryItemId: string): Promise<StockTransaction[]> {
    return await this.stockTransactionRepository.find({
      where: { inventoryItemId },
      relations: ['supplier', 'performedBy'],
      order: { transactionDate: 'DESC' },
    });
  }

  async findByType(transactionType: TransactionType): Promise<StockTransaction[]> {
    return await this.stockTransactionRepository.find({
      where: { transactionType },
      relations: ['inventoryItem', 'supplier', 'performedBy'],
      order: { transactionDate: 'DESC' },
    });
  }

  async findBySupplier(supplierId: string): Promise<StockTransaction[]> {
    return await this.stockTransactionRepository.find({
      where: { supplierId },
      relations: ['inventoryItem', 'performedBy'],
      order: { transactionDate: 'DESC' },
    });
  }

  async findByDateRange(startDate: Date, endDate: Date): Promise<StockTransaction[]> {
    return await this.stockTransactionRepository
      .createQueryBuilder('transaction')
      .where('transaction.transactionDate >= :startDate', { startDate })
      .andWhere('transaction.transactionDate <= :endDate', { endDate })
      .leftJoinAndSelect('transaction.inventoryItem', 'inventoryItem')
      .leftJoinAndSelect('transaction.supplier', 'supplier')
      .leftJoinAndSelect('transaction.performedBy', 'performedBy')
      .orderBy('transaction.transactionDate', 'DESC')
      .getMany();
  }

  async update(id: string, updateStockTransactionDto: UpdateStockTransactionDto): Promise<StockTransaction> {
    const stockTransaction = await this.findOne(id);

    // Recalculate total cost if quantity or unit cost changed
    if (
      updateStockTransactionDto.quantity ||
      updateStockTransactionDto.unitCost
    ) {
      const quantity = updateStockTransactionDto.quantity || stockTransaction.quantity;
      const unitCost = updateStockTransactionDto.unitCost || stockTransaction.unitCost;
      
      if (quantity && unitCost) {
        updateStockTransactionDto.totalCost = Number(quantity) * Number(unitCost);
      }
    }

    Object.assign(stockTransaction, updateStockTransactionDto);
    return await this.stockTransactionRepository.save(stockTransaction);
  }

  async remove(id: string): Promise<void> {
    const stockTransaction = await this.findOne(id);
    await this.stockTransactionRepository.remove(stockTransaction);
  }
}