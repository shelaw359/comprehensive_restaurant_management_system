import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  ManyToOne,
  JoinColumn,
} from 'typeorm';
import { Room } from '../../room/entities/room.entity';
import { User } from '../../user/entities/user.entity';
import { RoomBookingStatus } from '../../common/enums/room-booking-status.enum';

@Entity('room_bookings')
export class RoomBooking {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'room_id' })
  roomId: string;

  @ManyToOne(() => Room, (room) => room.bookings)
  @JoinColumn({ name: 'room_id' })
  room: Room;

  @Column({ name: 'user_id' })
  userId: string;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' })
  user: User;

  @Column({ name: 'guest_name' })
  guestName: string;

  @Column({ name: 'guest_email' })
  guestEmail: string;

  @Column({ name: 'guest_phone' })
  guestPhone: string;

  @Column({ name: 'number_of_guests', type: 'int' })
  numberOfGuests: number;

  @Column({ name: 'check_in_date', type: 'datetime' })
  checkInDate: Date;

  @Column({ name: 'check_out_date', type: 'datetime' })
  checkOutDate: Date;

  @Column({ name: 'actual_check_in', type: 'datetime', nullable: true })
  actualCheckIn: Date;

  @Column({ name: 'actual_check_out', type: 'datetime', nullable: true })
  actualCheckOut: Date;

  @Column({ name: 'total_price', type: 'decimal', precision: 10, scale: 2 })
  totalPrice: number;

  @Column({ name: 'deposit_paid', type: 'decimal', precision: 10, scale: 2, default: 0 })
  depositPaid: number;

  @Column({
    type: 'varchar',
    length: 20,
    default: RoomBookingStatus.PENDING,
  })
  status: RoomBookingStatus;

  @Column({ name: 'special_requests', type: 'text', nullable: true })
  specialRequests: string;

  @Column({ type: 'text', nullable: true })
  notes: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}