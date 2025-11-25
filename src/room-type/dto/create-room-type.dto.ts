import {
  IsString,
  IsUUID,
  IsNumber,
  IsBoolean,
  IsOptional,
  Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateRoomTypeDto {
  @ApiProperty({
    example: 'restaurant-uuid-123',
    description: 'Restaurant ID',
  })
  @IsUUID()
  restaurantId: string;

  @ApiProperty({
    example: 'Deluxe Suite',
    description: 'Room type name',
  })
  @IsString()
  typeName: string;

  @ApiPropertyOptional({
    example: 'Spacious room with king-size bed and ocean view',
    description: 'Room type description',
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({
    example: 5000.00,
    description: 'Base price per night in KES',
  })
  @IsNumber()
  @Min(0)
  basePrice: number;

  @ApiProperty({
    example: 2,
    description: 'Maximum number of guests',
  })
  @IsNumber()
  @Min(1)
  maxOccupancy: number;

  @ApiPropertyOptional({
    example: 'King Size',
    description: 'Type of bed',
  })
  @IsString()
  @IsOptional()
  bedType?: string;

  @ApiPropertyOptional({
    example: 45.5,
    description: 'Room size in square meters',
  })
  @IsNumber()
  @Min(0)
  @IsOptional()
  roomSize?: number;

  @ApiPropertyOptional({
    example: 'WiFi, TV, Mini-bar, Air conditioning, Balcony',
    description: 'Room amenities (comma-separated)',
  })
  @IsString()
  @IsOptional()
  amenities?: string;

  @ApiPropertyOptional({
    example: 'https://example.com/images/deluxe-suite.jpg',
    description: 'Room image URL',
  })
  @IsString()
  @IsOptional()
  imageUrl?: string;

  @ApiPropertyOptional({
    example: true,
    description: 'Is room type active',
  })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;
}