import {
  IsString,
  IsUUID,
  IsEmail,
  IsEnum,
  IsNumber,
  IsDateString,
  IsOptional,
  Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { RoomBookingStatus } from '../../common/enums/room-booking-status.enum';

export class CreateRoomBookingDto {
  @ApiProperty({
    example: 'room-uuid-123',
    description: 'Room ID',
  })
  @IsUUID()
  roomId: string;

  @ApiProperty({
    example: 'user-uuid-456',
    description: 'User ID',
  })
  @IsUUID()
  userId: string;

  @ApiProperty({
    example: 'John Doe',
    description: 'Guest name',
  })
  @IsString()
  guestName: string;

  @ApiProperty({
    example: 'john.doe@example.com',
    description: 'Guest email',
  })
  @IsEmail()
  guestEmail: string;

  @ApiProperty({
    example: '+254712345678',
    description: 'Guest phone number',
  })
  @IsString()
  guestPhone: string;

  @ApiProperty({
    example: 2,
    description: 'Number of guests',
  })
  @IsNumber()
  @Min(1)
  numberOfGuests: number;

  @ApiProperty({
    example: '2025-11-20T14:00:00Z',
    description: 'Check-in date',
  })
  @IsDateString()
  checkInDate: string;

  @ApiProperty({
    example: '2025-11-23T11:00:00Z',
    description: 'Check-out date',
  })
  @IsDateString()
  checkOutDate: string;

  @ApiProperty({
    example: 15000.00,
    description: 'Total price for the stay',
  })
  @IsNumber()
  @Min(0)
  totalPrice: number;

  @ApiPropertyOptional({
    example: 3000.00,
    description: 'Deposit amount paid',
  })
  @IsNumber()
  @Min(0)
  @IsOptional()
  depositPaid?: number;

  @ApiPropertyOptional({
    enum: RoomBookingStatus,
    example: RoomBookingStatus.PENDING,
    description: 'Booking status',
  })
  @IsEnum(RoomBookingStatus)
  @IsOptional()
  status?: RoomBookingStatus;

  @ApiPropertyOptional({
    example: 'Late check-in requested. Prefer ground floor room.',
    description: 'Special requests from guest',
  })
  @IsString()
  @IsOptional()
  specialRequests?: string;

  @ApiPropertyOptional({
    example: 'Corporate booking, invoice required',
    description: 'Internal notes',
  })
  @IsString()
  @IsOptional()
  notes?: string;
}