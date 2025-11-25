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
import { Address } from '../../address/entities/address.entity';

@Entity('restaurants')
export class Restaurant {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'nvarchar', length: 200 })
  name: string;

  @Column({ type: 'nvarchar', length: 'MAX', nullable: true })
  description: string;

  @Column({ type: 'nvarchar', length: 20, unique: true })
  phone: string;

  @Column({ type: 'nvarchar', length: 255, nullable: true })
  email: string;

  @Column({ type: 'nvarchar', length: 500, nullable: true })
  logoUrl: string;

  @Column({ type: 'nvarchar', length: 500, nullable: true })
  coverImageUrl: string;

  @Column({ type: 'time', nullable: true })
  openingTime: string;

  @Column({ type: 'time', nullable: true })
  closingTime: string;

  @Column({ type: 'decimal', precision: 3, scale: 2, default: 0 })
  rating: number;

  @Column({ type: 'bit', default: false })
  isVerified: boolean;

  @Column({ type: 'bit', default: true })
  isActive: boolean;

  // Foreign Keys
  @Column({ type: 'uniqueidentifier' })
  ownerId: string;

  @Column({ type: 'uniqueidentifier', nullable: true }) // ← ADD THIS
  managerId: string;

  @Column({ type: 'uniqueidentifier' })
  addressId: string;

  @CreateDateColumn({ type: 'datetime2' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'datetime2' })
  updatedAt: Date;

  // Relationships
  @ManyToOne(() => User)
  @JoinColumn({ name: 'ownerId' })
  owner: User;

  @ManyToOne(() => User) // ← ADD THIS
  @JoinColumn({ name: 'managerId' })
  manager: User;

  @ManyToOne(() => Address)
  @JoinColumn({ name: 'addressId' })
  address: Address;
}