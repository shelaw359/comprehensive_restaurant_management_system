import {
  IsString,
  IsEmail,
  IsUUID,
  IsEnum,
  IsOptional,
  IsNumber,
  Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { SupplierStatus } from 'src/common/enums/supplier-status.enum';

export class CreateSupplierDto {
  @ApiProperty({
    example: 'Fresh Foods Ltd',
    description: 'Supplier company name',
  })
  @IsString()
  supplierName: string;

  @ApiPropertyOptional({
    example: 'John Kamau',
    description: 'Contact person name',
  })
  @IsString()
  @IsOptional()
  contactPerson?: string;

  @ApiProperty({
    example: 'supplier@freshfoods.co.ke',
    description: 'Supplier email address',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    example: '+254712345678',
    description: 'Supplier phone number',
  })
  @IsString()
  phoneNumber: string;

  @ApiPropertyOptional({
    example: 'address-uuid-123',
    description: 'Address ID',
  })
  @IsUUID()
  @IsOptional()
  addressId?: string;

  @ApiPropertyOptional({
    example: 'P051234567A',
    description: 'Tax identification number',
  })
  @IsString()
  @IsOptional()
  taxId?: string;

  @ApiPropertyOptional({
    example: 'Net 30 days',
    description: 'Payment terms',
  })
  @IsString()
  @IsOptional()
  paymentTerms?: string;

  @ApiPropertyOptional({
    example: 100000,
    description: 'Credit limit in KES',
  })
  @IsNumber()
  @Min(0)
  @IsOptional()
  creditLimit?: number;

  @ApiPropertyOptional({
    enum: SupplierStatus,
    example: SupplierStatus.ACTIVE,
    description: 'Supplier status',
  })
  @IsEnum(SupplierStatus)
  @IsOptional()
  status?: SupplierStatus;

  @ApiPropertyOptional({
    example: 'Reliable supplier, delivers on time',
    description: 'Additional notes',
  })
  @IsString()
  @IsOptional()
  notes?: string;
}