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
import { Reservation } from '../../reservation/entities/reservation.entity';

@Entity('tables')
export class Table {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'nvarchar', length: 50 })
  tableNumber: string;

  @Column({ type: 'int' })
  capacity: number;

  @Column({ type: 'nvarchar', length: 100, nullable: true })
  location: string; // e.g., "Window", "Patio", "Indoor", "VIP Section"

  @Column({
    type: 'nvarchar',
    length: 50,
    default: 'available',
  })
  status: 'available' | 'occupied' | 'reserved' | 'maintenance';

  @Column({ type: 'bit', default: true })
  isActive: boolean;

  // Foreign Key
  @Column({ type: 'uniqueidentifier' })
  restaurantId: string;

  @CreateDateColumn({ type: 'datetime2' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'datetime2' })
  updatedAt: Date;

  // Relationships
  @ManyToOne(() => Restaurant)
  @JoinColumn({ name: 'restaurantId' })
  restaurant: Restaurant;

  @OneToMany(() => Reservation, (reservation) => reservation.table)
  reservations: Reservation[];
}