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
import { User } from '../../user/entities/user.entity';
import { PaymentStatus, PaymentMethod } from '../../common/enums';
import { Invoice } from '../../invoice/entities/invoice.entity';

@Entity('payments')
export class Payment {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'nvarchar', length: 50, unique: true })
  paymentNumber: string; // e.g., "PAY-20250118-001"

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  amount: number;

  @Column({
    type: 'nvarchar',
    length: 50,
    enum: PaymentMethod,
  })
  paymentMethod: PaymentMethod; // cash, mpesa, card, paypal, bank_transfer

  @Column({
    type: 'nvarchar',
    length: 50,
    enum: PaymentStatus,
    default: PaymentStatus.PENDING,
  })
  status: PaymentStatus; // pending, completed, failed, refunded

  @Column({ type: 'nvarchar', length: 255, nullable: true })
  transactionReference: string; // M-Pesa code, Card transaction ID, etc.

  @Column({ type: 'nvarchar', length: 255, nullable: true })
  paymentGatewayResponse: string; // Response from payment gateway

  @Column({ type: 'datetime2', nullable: true })
  paidAt: Date;

  @Column({ type: 'nvarchar', length: 'MAX', nullable: true })
  notes: string;

  // Foreign Keys
  @Column({ type: 'uniqueidentifier' })
  orderId: string;

  @Column({ type: 'uniqueidentifier' })
  userId: string;

  @CreateDateColumn({ type: 'datetime2' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'datetime2' })
  updatedAt: Date;

  // Relationships
  @ManyToOne(() => Order)
  @JoinColumn({ name: 'orderId' })
  order: Order;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'userId' })
  user: User;

  @OneToOne(() => Invoice, (invoice) => invoice.payment)
  invoice: Invoice;
}