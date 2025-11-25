import {
  IsNotEmpty,
  IsUUID,
  IsOptional,
  IsInt,
  IsString,
  Min,
  Length,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateOrderMenuItemDto {
  @ApiProperty({ example: 'uuid-of-order' })
  @IsNotEmpty()
  @IsUUID()
  orderId: string;

  @ApiProperty({ example: 'uuid-of-menu-item' })
  @IsNotEmpty()
  @IsUUID()
  menuItemId: string;

  @ApiProperty({ example: 2 })
  @IsNotEmpty()
  @IsInt()
  @Min(1)
  quantity: number;

  @ApiPropertyOptional({ example: 'No onions, extra cheese' })
  @IsOptional()
  @IsString()
  @Length(1, 1000)
  notes?: string;
}