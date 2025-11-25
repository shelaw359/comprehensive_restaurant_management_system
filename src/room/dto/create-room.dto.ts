import {
  IsString,
  IsUUID,
  IsEnum,
  IsNumber,
  IsBoolean,
  IsOptional,
  IsDateString,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { RoomStatus } from '../../common/enums/room-status.enum';

export class CreateRoomDto {
  @ApiProperty({
    example: 'restaurant-uuid-123',
    description: 'Restaurant ID',
  })
  @IsUUID()
  restaurantId: string;

  @ApiProperty({
    example: 'room-type-uuid-456',
    description: 'Room type ID',
  })
  @IsUUID()
  roomTypeId: string;

  @ApiProperty({
    example: '101',
    description: 'Room number',
  })
  @IsString()
  roomNumber: string;

  @ApiPropertyOptional({
    example: 1,
    description: 'Floor number',
  })
  @IsNumber()
  @IsOptional()
  floorNumber?: number;

  @ApiPropertyOptional({
    enum: RoomStatus,
    example: RoomStatus.AVAILABLE,
    description: 'Room status',
  })
  @IsEnum(RoomStatus)
  @IsOptional()
  status?: RoomStatus;

  @ApiPropertyOptional({
    example: 'Recently renovated',
    description: 'Additional notes',
  })
  @IsString()
  @IsOptional()
  notes?: string;

  @ApiPropertyOptional({
    example: '2025-11-18T10:00:00Z',
    description: 'Last cleaning date',
  })
  @IsDateString()
  @IsOptional()
  lastCleaned?: string;

  @ApiPropertyOptional({
    example: true,
    description: 'Is room active',
  })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}