import {
  IsString,
  IsUUID,
  IsNumber,
  IsEnum,
  IsOptional,
  IsDateString,
  Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { InvoiceStatus } from '../../common/enums/invoice-status.enum';

export class CreateInvoiceDto {
  @ApiProperty({
    example: 'INV-2025-00001',
    description: 'Unique invoice number',
  })
  @IsString()
  invoiceNumber: string;

  @ApiProperty({
    example: 'abc-123-def-456',
    description: 'Order ID this invoice belongs to',
  })
  @IsUUID()
  orderId: string;

  @ApiProperty({
    example: 'user-789-xyz-012',
    description: 'Customer/User ID',
  })
  @IsUUID()
  userId: string;

  @ApiProperty({
    example: 1000.00,
    description: 'Subtotal before taxes and fees',
  })
  @IsNumber()
  @Min(0)
  subtotal: number;

  @ApiPropertyOptional({
    example: 160.00,
    description: 'Tax amount (auto-calculated if taxPercentage provided)',
  })
  @IsNumber()
  @Min(0)
  @IsOptional()
  tax?: number;

  @ApiPropertyOptional({
    example: 16,
    description: 'Tax percentage (e.g., 16 for 16% VAT)',
  })
  @IsNumber()
  @Min(0)
  @IsOptional()
  taxPercentage?: number;

  @ApiPropertyOptional({
    example: 100.00,
    description: 'Service charge amount',
  })
  @IsNumber()
  @Min(0)
  @IsOptional()
  serviceCharge?: number;

  @ApiPropertyOptional({
    example: 200.00,
    description: 'Delivery fee',
  })
  @IsNumber()
  @Min(0)
  @IsOptional()
  deliveryFee?: number;

  @ApiPropertyOptional({
    example: 50.00,
    description: 'Discount amount',
  })
  @IsNumber()
  @Min(0)
  @IsOptional()
  discount?: number;

  @ApiProperty({
    example: 1410.00,
    description: 'Total amount (auto-calculated)',
  })
  @IsNumber()
  @Min(0)
  totalAmount: number;

  @ApiPropertyOptional({
    enum: InvoiceStatus,
    example: InvoiceStatus.PENDING,
    description: 'Invoice status',
  })
  @IsEnum(InvoiceStatus)
  @IsOptional()
  status?: InvoiceStatus;

  @ApiPropertyOptional({
    example: '2025-12-18T00:00:00Z',
    description: 'Payment due date (for corporate clients)',
  })
  @IsDateString()
  @IsOptional()
  dueDate?: string;

  @ApiPropertyOptional({
    example: 'Corporate lunch order for 20 people',
    description: 'Additional notes',
  })
  @IsString()
  @IsOptional()
  notes?: string;
}