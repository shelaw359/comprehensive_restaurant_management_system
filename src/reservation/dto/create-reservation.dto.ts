import {
  IsNotEmpty,
  IsString,
  IsUUID,
  IsOptional,
  IsInt,
  IsEnum,
  IsDateString,
  IsEmail,
  Matches,
  Min,
  Length,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ReservationStatus } from '../../common/enums';

export class CreateReservationDto {
  @ApiProperty({ example: '2025-01-20' })
  @IsNotEmpty()
  @IsDateString()
  reservationDate: string;

  @ApiProperty({ example: '19:30' })
  @IsNotEmpty()
  @IsString()
  @Matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, { message: 'Invalid time format (HH:mm)' })
  reservationTime: string;

  @ApiProperty({ example: 4 })
  @IsNotEmpty()
  @IsInt()
  @Min(1)
  partySize: number;

  @ApiPropertyOptional({ example: 'dine_in' })
  @IsOptional()
  @IsEnum(['dine_in', 'event', 'party', 'business'])
  reservationType?: 'dine_in' | 'event' | 'party' | 'business';

  @ApiPropertyOptional({ example: 'Window seat preferred' })
  @IsOptional()
  @IsString()
  @Length(1, 1000)
  specialRequests?: string;

  @ApiPropertyOptional({ example: '+254712345678' })
  @IsOptional()
  @IsString()
  @Matches(/^\+?[1-9]\d{1,14}$/, { message: 'Invalid phone number' })
  contactPhone?: string;

  @ApiPropertyOptional({ example: 'customer@example.com' })
  @IsOptional()
  @IsEmail()
  contactEmail?: string;

  @ApiProperty({ example: 'uuid-of-user' })
  @IsNotEmpty()
  @IsUUID()
  userId: string;

  @ApiProperty({ example: 'uuid-of-restaurant' })
  @IsNotEmpty()
  @IsUUID()
  restaurantId: string;

  @ApiPropertyOptional({ example: 'uuid-of-table' })
  @IsOptional()
  @IsUUID()
  tableId?: string;
}