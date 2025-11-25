import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { City } from '../../city/entities/city.entity';
import { User } from '../../user/entities/user.entity'; // ← ADD THIS

@Entity('addresses')
export class Address {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'nvarchar', length: 255 })
  street: string;

  @Column({ type: 'nvarchar', length: 100, nullable: true })
  building: string;

  @Column({ type: 'nvarchar', length: 50, nullable: true })
  apartmentNumber: string;

  @Column({ type: 'nvarchar', length: 20, nullable: true })
  postalCode: string;

  @Column({ type: 'decimal', precision: 10, scale: 7, nullable: true })
  latitude: number;

  @Column({ type: 'decimal', precision: 10, scale: 7, nullable: true })
  longitude: number;

  @Column({ type: 'uniqueidentifier' })
  cityId: string;

  // ✅ ADD THIS - Link address to user who created it
  @Column({ type: 'uniqueidentifier' })
  userId: string;

  @Column({ type: 'bit', default: true })
  isActive: boolean;

  @CreateDateColumn({ type: 'datetime2' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'datetime2' })
  updatedAt: Date;

  // Relationship with City
  @ManyToOne(() => City, (city) => city.addresses)
  @JoinColumn({ name: 'cityId' })
  city: City;

  // ✅ ADD THIS - Relationship with User
  @ManyToOne(() => User, (user) => user.addresses)
  @JoinColumn({ name: 'userId' })
  user: User;
}