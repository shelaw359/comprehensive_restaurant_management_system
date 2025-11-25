import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Restaurant } from '../../restaurant/entities/restaurant.entity';
import { Supplier } from '../../supplier/entities/supplier.entity';
import { StockTransaction } from '../../stock-transaction/entities/stock-transaction.entity';
import { InventoryCategory } from '../../common/enums/inventory-category.enum';
import { UnitOfMeasure } from '../../common/enums/unit-of-measure.enum';

@Entity('inventory_items')
export class InventoryItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'restaurant_id' })
  restaurantId: string;

  @ManyToOne(() => Restaurant)
  @JoinColumn({ name: 'restaurant_id' })
  restaurant: Restaurant;

  @Column({ name: 'supplier_id', nullable: true })
  supplierId: string;

  @ManyToOne(() => Supplier, (supplier) => supplier.inventoryItems)
  @JoinColumn({ name: 'supplier_id' })
  supplier: Supplier;

  @Column({ name: 'item_name' })
  itemName: string;

  @Column({ unique: true })
  sku: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({
    type: 'varchar',
    length: 20,
  })
  category: InventoryCategory;

  @Column({
    name: 'unit_of_measure',
    type: 'varchar',
    length: 20,
  })
  unitOfMeasure: UnitOfMeasure;

  @Column({ name: 'current_stock', type: 'decimal', precision: 10, scale: 2, default: 0 })
  currentStock: number;

  @Column({ name: 'minimum_stock', type: 'decimal', precision: 10, scale: 2, default: 0 })
  minimumStock: number;

  @Column({ name: 'maximum_stock', type: 'decimal', precision: 10, scale: 2, nullable: true })
  maximumStock: number;

  @Column({ name: 'reorder_point', type: 'decimal', precision: 10, scale: 2, nullable: true })
  reorderPoint: number;

  @Column({ name: 'unit_cost', type: 'decimal', precision: 10, scale: 2, default: 0 })
  unitCost: number;

  @Column({ name: 'last_purchase_date', type: 'datetime', nullable: true })
  lastPurchaseDate: Date;

  @Column({ name: 'last_purchase_price', type: 'decimal', precision: 10, scale: 2, nullable: true })
  lastPurchasePrice: number;

  @Column({ name: 'is_active', type: 'bit', default: 1 })
  isActive: boolean;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @OneToMany(() => StockTransaction, (transaction) => transaction.inventoryItem)
  stockTransactions: StockTransaction[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}