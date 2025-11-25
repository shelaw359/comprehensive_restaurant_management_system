import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Order } from '../../order/entities/order.entity';
import { MenuItemEntity } from '../../menu_item/entities/menu_item.entity';

@Entity('order_menu_items')
export class OrderMenuItem {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'int' })
  quantity: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  unitPrice: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  totalPrice: number; // quantity * unitPrice

  @Column({ type: 'nvarchar', length: 'MAX', nullable: true })
  notes: string; // Special instructions for this item

  // Foreign Keys
  @Column({ type: 'uniqueidentifier' })
  orderId: string;

  @Column({ type: 'uniqueidentifier' })
  menuItemId: string;

  @CreateDateColumn({ type: 'datetime2' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'datetime2' })
  updatedAt: Date;

  // Relationships
  @ManyToOne(() => Order)
  @JoinColumn({ name: 'orderId' })
  order: Order;

  @ManyToOne(() => MenuItemEntity)
  @JoinColumn({ name: 'menuItemId' })
  menuItem: MenuItemEntity;
}