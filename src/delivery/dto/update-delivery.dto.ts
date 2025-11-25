import { PartialType } from '@nestjs/swagger';
import { CreateDeliveryDto } from './create-delivery.dto';
import { IsEnum, IsDateString, IsOptional, IsString, IsNumber, Min, Max } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { DeliveryStatus } from '../../common/enums/delivery-status.enum';

export class UpdateDeliveryDto extends PartialType(CreateDeliveryDto) {
  @ApiPropertyOptional({
    enum: DeliveryStatus,
    example: DeliveryStatus.IN_TRANSIT,
    description: 'Update delivery status',
  })
  @IsEnum(DeliveryStatus)
  @IsOptional()
  status?: DeliveryStatus;

  @ApiPropertyOptional({
    example: '2025-11-18T14:00:00Z',
    description: 'Pickup time from restaurant',
  })
  @IsDateString()
  @IsOptional()
  pickupTime?: string;

  @ApiPropertyOptional({
    example: '2025-11-18T14:45:00Z',
    description: 'Actual delivery time',
  })
  @IsDateString()
  @IsOptional()
  actualDeliveryTime?: string;

  @ApiPropertyOptional({
    example: 'Customer was not home, left with security',
    description: 'Driver notes about the delivery',
  })
  @IsString()
  @IsOptional()
  driverNotes?: string;

  @ApiPropertyOptional({
    example: 5,
    description: 'Customer rating (1-5)',
  })
  @IsNumber()
  @Min(1)
  @Max(5)
  @IsOptional()
  customerRating?: number;

  @ApiPropertyOptional({
    example: 'Fast delivery, food was hot!',
    description: 'Customer feedback',
  })
  @IsString()
  @IsOptional()
  customerFeedback?: string;
}