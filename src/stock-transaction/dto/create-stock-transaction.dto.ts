import {
  IsString,
  IsUUID,
  IsEnum,
  IsOptional,
  IsNumber,
  IsDateString,
  Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { TransactionType } from 'src/common/enums'; 

export class CreateStockTransactionDto {
  @ApiProperty({
    example: 'inventory-item-uuid-123',
    description: 'Inventory item ID',
  })
  @IsUUID()
  inventoryItemId: string;

  @ApiProperty({
    enum: TransactionType,
    example: TransactionType.PURCHASE,
    description: 'Transaction type',
  })
  @IsEnum(TransactionType)
  transactionType: TransactionType;

  @ApiProperty({
    example: 50,
    description: 'Quantity',
  })
  @IsNumber()
  @Min(0.01)
  quantity: number;

  @ApiPropertyOptional({
    example: 150.00,
    description: 'Unit cost',
  })
  @IsNumber()
  @Min(0)
  @IsOptional()
  unitCost?: number;

  @ApiPropertyOptional({
    example: 7500.00,
    description: 'Total cost',
  })
  @IsNumber()
  @Min(0)
  @IsOptional()
  totalCost?: number;

  @ApiProperty({
    example: 100,
    description: 'Stock level before transaction',
  })
  @IsNumber()
  @Min(0)
  stockBefore: number;

  @ApiProperty({
    example: 150,
    description: 'Stock level after transaction',
  })
  @IsNumber()
  @Min(0)
  stockAfter: number;

  @ApiPropertyOptional({
    example: 'supplier-uuid-456',
    description: 'Supplier ID (for purchases)',
  })
  @IsUUID()
  @IsOptional()
  supplierId?: string;

  @ApiProperty({
    example: 'user-uuid-789',
    description: 'User who performed the transaction',
  })
  @IsUUID()
  performedById: string;

  @ApiPropertyOptional({
    example: 'PO-2025-001',
    description: 'Reference number (PO, invoice, etc)',
  })
  @IsString()
  @IsOptional()
  referenceNumber?: string;

  @ApiProperty({
    example: '2025-11-18T14:30:00Z',
    description: 'Transaction date',
  })
  @IsDateString()
  transactionDate: string;

  @ApiPropertyOptional({
    example: 'Purchased from Fresh Foods Ltd',
    description: 'Additional notes',
  })
  @IsString()
  @IsOptional()
  notes?: string;
}