import {
  IsNotEmpty,
  IsString,
  IsUUID,
  IsOptional,
  IsInt,
  IsEnum,
  Min,
  Length,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateTableDto {
  @ApiProperty({ example: 'T-01' })
  @IsNotEmpty()
  @IsString()
  @Length(1, 50)
  tableNumber: string;

  @ApiProperty({ example: 4 })
  @IsNotEmpty()
  @IsInt()
  @Min(1)
  capacity: number;

  @ApiPropertyOptional({ example: 'Window' })
  @IsOptional()
  @IsString()
  @Length(1, 100)
  location?: string;

  @ApiPropertyOptional({ example: 'available' })
  @IsOptional()
  @IsEnum(['available', 'occupied', 'reserved', 'maintenance'])
  status?: 'available' | 'occupied' | 'reserved' | 'maintenance';

  @ApiProperty({ example: 'uuid-of-restaurant' })
  @IsNotEmpty()
  @IsUUID()
  restaurantId: string;
}