import {
  IsNotEmpty,
  IsUUID,
  IsOptional,
  IsEnum,
  IsNumber,
  IsString,
  Min,
  Length,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { PaymentMethod } from '../../common/enums';

export class CreatePaymentDto {
  @ApiProperty({ example: 150.00 })
  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  amount: number;

  @ApiProperty({ enum: PaymentMethod, example: PaymentMethod.MPESA })
  @IsNotEmpty()
  @IsEnum(PaymentMethod)
  paymentMethod: PaymentMethod;

  @ApiPropertyOptional({ example: 'QA12BC34DE' })
  @IsOptional()
  @IsString()
  @Length(1, 255)
  transactionReference?: string;

  @ApiPropertyOptional({ example: 'Additional payment notes' })
  @IsOptional()
  @IsString()
  notes?: string;

  @ApiProperty({ example: 'uuid-of-order' })
  @IsNotEmpty()
  @IsUUID()
  orderId: string;

  @ApiProperty({ example: 'uuid-of-user' })
  @IsNotEmpty()
  @IsUUID()
  userId: string;
}