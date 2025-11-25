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
import { User } from '../../user/entities/user.entity';
import { Restaurant } from '../../restaurant/entities/restaurant.entity';
import { Table } from '../../table/entities/table.entity';
import { OrderStatus, OrderType } from '../../common/enums';
import { OrderMenuItem } from '../../order_menu_item/entities/order_menu_item.entity'; // ← Imported

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'nvarchar', length: 50, unique: true })
  orderNumber: string;

  @Column({
    type: 'nvarchar',
    length: 50,
    enum: OrderType,
    default: OrderType.DINE_IN,
  })
  orderType: OrderType;

  @Column({
    type: 'nvarchar',
    length: 50,
    enum: OrderStatus,
    default: OrderStatus.PENDING,
  })
  status: OrderStatus;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  subtotal: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  tax: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  deliveryFee: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0 })
  discount: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  total: number;

  @Column({ type: 'nvarchar', length: 'MAX', nullable: true })
  specialInstructions: string;

  @Column({ type: 'nvarchar', length: 500, nullable: true })
  deliveryAddress: string;

  @Column({ type: 'datetime2', nullable: true })
  estimatedDeliveryTime: Date;

  @Column({ type: 'datetime2', nullable: true })
  completedAt: Date;

  // Foreign Keys
  @Column({ type: 'uniqueidentifier' })
  userId: string;

  @Column({ type: 'uniqueidentifier' })
  restaurantId: string;

  @Column({ type: 'uniqueidentifier', nullable: true })
  tableId: string;

  @CreateDateColumn({ type: 'datetime2' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'datetime2' })
  updatedAt: Date;

  // Relationships
  @ManyToOne(() => User)
  @JoinColumn({ name: 'userId' })
  user: User;

  @ManyToOne(() => Restaurant)
  @JoinColumn({ name: 'restaurantId' })
  restaurant: Restaurant;

  @ManyToOne(() => Table, { nullable: true })
  @JoinColumn({ name: 'tableId' })
  table: Table;

  @OneToMany(() => OrderMenuItem, (orderMenuItem) => orderMenuItem.order) 
  orderMenuItems: OrderMenuItem[]; 
}