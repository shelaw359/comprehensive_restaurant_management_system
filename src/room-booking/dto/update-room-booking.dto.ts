import { PartialType } from '@nestjs/swagger';
import { CreateRoomBookingDto } from './create-room-booking.dto';
import { IsEnum, IsDateString, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { RoomBookingStatus } from '../../common/enums/room-booking-status.enum';

export class UpdateRoomBookingDto extends PartialType(CreateRoomBookingDto) {
  @ApiPropertyOptional({
    enum: RoomBookingStatus,
    example: RoomBookingStatus.CHECKED_IN,
    description: 'Update booking status',
  })
  @IsEnum(RoomBookingStatus)
  @IsOptional()
  status?: RoomBookingStatus;

  @ApiPropertyOptional({
    example: '2025-11-20T15:30:00Z',
    description: 'Actual check-in time',
  })
  @IsDateString()
  @IsOptional()
  actualCheckIn?: string;

  @ApiPropertyOptional({
    example: '2025-11-23T10:45:00Z',
    description: 'Actual check-out time',
  })
  @IsDateString()
  @IsOptional()
  actualCheckOut?: string;
}