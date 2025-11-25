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
import { RoomType } from '../../room-type/entities/room-type.entity';
import { RoomBooking } from '../../room-booking/entities/room-booking.entity';
import { RoomStatus } from '../../common/enums/room-status.enum';

@Entity('rooms')
export class Room {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'restaurant_id' })
  restaurantId: string;

  @ManyToOne(() => Restaurant)
  @JoinColumn({ name: 'restaurant_id' })
  restaurant: Restaurant;

  @Column({ name: 'room_type_id' })
  roomTypeId: string;

  @ManyToOne(() => RoomType, (roomType) => roomType.rooms)
  @JoinColumn({ name: 'room_type_id' })
  roomType: RoomType;

  @Column({ name: 'room_number', unique: true })
  roomNumber: string;

  @Column({ name: 'floor_number', type: 'int', nullable: true })
  floorNumber: number;

  @Column({
    type: 'varchar',
    length: 20,
    default: RoomStatus.AVAILABLE,
  })
  status: RoomStatus;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @Column({ name: 'last_cleaned', type: 'datetime', nullable: true })
  lastCleaned: Date;

  @Column({ name: 'is_active', type: 'bit', default: 1 })
  isActive: boolean;

  @OneToMany(() => RoomBooking, (booking) => booking.room)
  bookings: RoomBooking[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}