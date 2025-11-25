export class MenuItem {}
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Category } from '../../category/entities/category.entity';
import { Restaurant } from '../../restaurant/entities/restaurant.entity';

@Entity('menu_items')
export class MenuItemEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'nvarchar', length: 200 })
  name: string;

  @Column({ type: 'nvarchar', length: 'MAX', nullable: true })
  description: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  price: number;

  @Column({ type: 'nvarchar', length: 500, nullable: true })
  imageUrl: string;

  @Column({ type: 'bit', default: true })
  isAvailable: boolean;

  @Column({ type: 'bit', default: false })
  isVegetarian: boolean;

  @Column({ type: 'bit', default: false })
  isVegan: boolean;

  @Column({ type: 'bit', default: false })
  isGlutenFree: boolean;

  @Column({ type: 'bit', default: false })
  isSpicy: boolean;

  @Column({ type: 'int', default: 0 })
  preparationTime: number; // in minutes

  @Column({ type: 'int', default: 0 })
  calories: number;

  @Column({ type: 'int', default: 0 })
  displayOrder: number;

  @Column({ type: 'bit', default: true })
  isActive: boolean;

  // Foreign Keys
  @Column({ type: 'uniqueidentifier' })
  categoryId: string;

  @Column({ type: 'uniqueidentifier' })
  restaurantId: string;

  @CreateDateColumn({ type: 'datetime2' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'datetime2' })
  updatedAt: Date;

  // Relationships
  @ManyToOne(() => Category)
  @JoinColumn({ name: 'categoryId' })
  category: Category;

  @ManyToOne(() => Restaurant)
  @JoinColumn({ name: 'restaurantId' })
  restaurant: Restaurant;
}