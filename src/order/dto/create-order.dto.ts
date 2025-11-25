import {
  IsNotEmpty,
  IsString,
  IsUUID,
  IsOptional,
  IsEnum,
  IsNumber,
  IsArray,
  ValidateNested,
  Min,
  Length,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { OrderType } from '../../common/enums';

class OrderItemDto {
  @ApiProperty({ example: 'uuid-of-menu-item' })
  @IsNotEmpty()
  @IsUUID()
  menuItemId: string;

  @ApiProperty({ example: 2 })
  @IsNotEmpty()
  @IsNumber()
  @Min(1)
  quantity: number;

  @ApiPropertyOptional({ example: 'No onions' })
  @IsOptional()
  @IsString()
  notes?: string;
}

export class CreateOrderDto {
  @ApiProperty({ enum: OrderType, example: OrderType.DINE_IN })
  @IsNotEmpty()
  @IsEnum(OrderType)
  orderType: OrderType;

  @ApiProperty({ type: [OrderItemDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items: OrderItemDto[];

  @ApiPropertyOptional({ example: 'Extra napkins please' })
  @IsOptional()
  @IsString()
  @Length(1, 1000)
  specialInstructions?: string;

  @ApiPropertyOptional({ example: '123 Main St, Nairobi' })
  @IsOptional()
  @IsString()
  @Length(1, 500)
  deliveryAddress?: string;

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