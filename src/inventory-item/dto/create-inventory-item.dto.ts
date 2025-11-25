import {
  IsString,
  IsUUID,
  IsEnum,
  IsOptional,
  IsNumber,
  IsBoolean,
  Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { InventoryCategory } from '../../common/enums/inventory-category.enum';
import { UnitOfMeasure } from '../../common/enums/unit-of-measure.enum';

export class CreateInventoryItemDto {
  @ApiProperty({
    example: 'restaurant-uuid-123',
    description: 'Restaurant ID',
  })
  @IsUUID()
  restaurantId: string;

  @ApiPropertyOptional({
    example: 'supplier-uuid-456',
    description: 'Supplier ID',
  })
  @IsUUID()
  @IsOptional()
  supplierId?: string;

  @ApiProperty({
    example: 'Premium Rice',
    description: 'Item name',
  })
  @IsString()
  itemName: string;

  @ApiProperty({
    example: 'RICE-001',
    description: 'Stock keeping unit (SKU)',
  })
  @IsString()
  sku: string;

  @ApiPropertyOptional({
    example: 'High quality basmati rice from Pakistan',
    description: 'Item description',
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({
    enum: InventoryCategory,
    example: InventoryCategory.INGREDIENT,
    description: 'Item category',
  })
  @IsEnum(InventoryCategory)
  category: InventoryCategory;

  @ApiProperty({
    enum: UnitOfMeasure,
    example: UnitOfMeasure.KILOGRAM,
    description: 'Unit of measure',
  })
  @IsEnum(UnitOfMeasure)
  unitOfMeasure: UnitOfMeasure;

  @ApiPropertyOptional({
    example: 100,
    description: 'Current stock quantity',
  })
  @IsNumber()
  @Min(0)
  @IsOptional()
  currentStock?: number;

  @ApiProperty({
    example: 20,
    description: 'Minimum stock level',
  })
  @IsNumber()
  @Min(0)
  minimumStock: number;

  @ApiPropertyOptional({
    example: 500,
    description: 'Maximum stock level',
  })
  @IsNumber()
  @Min(0)
  @IsOptional()
  maximumStock?: number;

  @ApiPropertyOptional({
    example: 30,
    description: 'Reorder point',
  })
  @IsNumber()
  @Min(0)
  @IsOptional()
  reorderPoint?: number;

  @ApiProperty({
    example: 150.0,
    description: 'Unit cost in KES',
  })
  @IsNumber()
  @Min(0)
  unitCost: number;

  @ApiPropertyOptional({
    example: true,
    description: 'Is item active',
  })
  @IsBoolean()
  @IsOptional()
  isActive?: boolean;

  @ApiPropertyOptional({
    example: 'Store in cool dry place',
    description: 'Additional notes',
  })
  @IsString()
  @IsOptional()
  notes?: string;
}