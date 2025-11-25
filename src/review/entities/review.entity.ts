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

@Entity('reviews')
export class Review {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'int' })
  rating: number; // 1-5

  @Column({ type: 'nvarchar', length: 'MAX', nullable: true })
  comment: string;

  @Column({ type: 'nvarchar', length: 'MAX', nullable: true })
  staffResponse: string;

  @Column({ type: 'nvarchar', length: 100, nullable: true })
  respondedBy: string;

  @Column({ type: 'datetime2', nullable: true })
  respondedAt: Date;

  @Column({ type: 'bit', default: true })
  isActive: boolean;

  // Foreign Keys
  @Column({ type: 'uniqueidentifier' })
  userId: string;

  @Column({ type: 'uniqueidentifier' })
  restaurantId: string;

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
}