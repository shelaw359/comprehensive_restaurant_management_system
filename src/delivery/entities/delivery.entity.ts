import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
  OneToOne,
} from 'typeorm';
import { Order } from '../../order/entities/order.entity';
import { Driver } from '../../driver/entities/driver.entity';
import { Address } from '../../address/entities/address.entity';
import { DeliveryStatus } from '../../common/enums/delivery-status.enum';

@Entity('deliveries')
export class Delivery {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'order_id' })
  orderId: string;

  @OneToOne(() => Order)
  @JoinColumn({ name: 'order_id' })
  order: Order;

  @Column({ name: 'driver_id', nullable: true })
  driverId: string;

  @ManyToOne(() => Driver, (driver) => driver.deliveries)
  @JoinColumn({ name: 'driver_id' })
  driver: Driver;

  @Column({ name: 'delivery_address_id' })
  deliveryAddressId: string;

  @ManyToOne(() => Address)
  @JoinColumn({ name: 'delivery_address_id' })
  deliveryAddress: Address;

  @Column({
    type: 'varchar',
    length: 20,
    default: DeliveryStatus.PENDING,
  })
  status: DeliveryStatus;

  @Column({ name: 'pickup_time', type: 'datetime', nullable: true })
  pickupTime: Date;

  @Column({ name: 'estimated_delivery_time', type: 'datetime', nullable: true })
  estimatedDeliveryTime: Date;

  @Column({ name: 'actual_delivery_time', type: 'datetime', nullable: true })
  actualDeliveryTime: Date;

  @Column({ name: 'delivery_fee', type: 'decimal', precision: 10, scale: 2, default: 0 })
  deliveryFee: number;

  @Column({ name: 'distance_km', type: 'decimal', precision: 10, scale: 2, nullable: true })
  distanceKm: number;

  @Column({ name: 'customer_name' })
  customerName: string;

  @Column({ name: 'customer_phone' })
  customerPhone: string;

  @Column({ name: 'delivery_instructions', type: 'text', nullable: true })
  deliveryInstructions: string;

  @Column({ name: 'driver_notes', type: 'text', nullable: true })
  driverNotes: string;

  @Column({ name: 'customer_rating', type: 'int', nullable: true })
  customerRating: number;

  @Column({ name: 'customer_feedback', type: 'text', nullable: true })
  customerFeedback: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}