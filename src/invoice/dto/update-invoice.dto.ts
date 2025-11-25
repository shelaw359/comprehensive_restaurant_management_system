import { PartialType } from '@nestjs/swagger';
import { CreateInvoiceDto } from './create-invoice.dto';
import { IsEnum, IsDateString, IsOptional } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { InvoiceStatus } from '../../common/enums/invoice-status.enum';

export class UpdateInvoiceDto extends PartialType(CreateInvoiceDto) {
  @ApiPropertyOptional({
    enum: InvoiceStatus,
    example: InvoiceStatus.PAID,
    description: 'Update invoice status',
  })
  @IsEnum(InvoiceStatus)
  @IsOptional()
  status?: InvoiceStatus;

  @ApiPropertyOptional({
    example: '2025-11-18T10:30:00Z',
    description: 'Timestamp when invoice was paid',
  })
  @IsDateString()
  @IsOptional()
  paidAt?: string;
}