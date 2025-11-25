import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { User } from '../../user/entities/user.entity';
import { Restaurant } from '../../restaurant/entities/restaurant.entity';
import { Table } from '../../table/entities/table.entity';
import { ReservationStatus } from '../../common/enums';

@Entity('reservations')
export class Reservation {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'nvarchar', length: 50, unique: true })
  reservationNumber: string; // e.g., "RES-20250118-001"

  @Column({ type: 'date' })
  reservationDate: Date;

  @Column({ type: 'time' })
  reservationTime: string; // e.g., "19:30"

  @Column({ type: 'int' })
  partySize: number;

  @Column({
    type: 'nvarchar',
    length: 50,
    default: 'dine_in',
  })
  reservationType: 'dine_in' | 'event' | 'party' | 'business';

  @Column({
    type: 'nvarchar',
    length: 50,
    enum: ReservationStatus,
    default: ReservationStatus.PENDING,
  })
  status: ReservationStatus;

  @Column({ type: 'nvarchar', length: 'MAX', nullable: true })
  specialRequests: string;

  @Column({ type: 'nvarchar', length: 20, nullable: true })
  contactPhone: string;

  @Column({ type: 'nvarchar', length: 255, nullable: true })
  contactEmail: string;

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
}