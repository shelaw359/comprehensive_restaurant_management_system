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
import { Room } from '../../room/entities/room.entity';

@Entity('room_types')
export class RoomType {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'restaurant_id' })
  restaurantId: string;

  @ManyToOne(() => Restaurant)
  @JoinColumn({ name: 'restaurant_id' })
  restaurant: Restaurant;

  @Column({ name: 'type_name' })
  typeName: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({ name: 'base_price', type: 'decimal', precision: 10, scale: 2 })
  basePrice: number;

  @Column({ name: 'max_occupancy', type: 'int' })
  maxOccupancy: number;

  @Column({ name: 'bed_type', nullable: true })
  bedType: string;

  @Column({ name: 'room_size', type: 'decimal', precision: 10, scale: 2, nullable: true })
  roomSize: number;

  @Column({ type: 'text', nullable: true })
  amenities: string;

  @Column({ name: 'image_url', nullable: true })
  imageUrl: string;

  @Column({ name: 'is_active', type: 'bit', default: 1 })
  isActive: boolean;

  @OneToMany(() => Room, (room) => room.roomType)
  rooms: Room[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}