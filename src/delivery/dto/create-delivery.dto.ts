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
import { DeliveryStatus } from '../../common/enums/delivery-status.enum';

export class CreateDeliveryDto {
  @ApiProperty({
    example: 'order-123-abc',
    description: 'Order ID to be delivered',
  })
  @IsUUID()
  orderId: string;

  @ApiPropertyOptional({
    example: 'driver-456-def',
    description: 'Assigned driver ID',
  })
  @IsUUID()
  @IsOptional()
  driverId?: string;

  @ApiProperty({
    example: 'address-789-ghi',
    description: 'Delivery address ID',
  })
  @IsUUID()
  deliveryAddressId: string;

  @ApiPropertyOptional({
    enum: DeliveryStatus,
    example: DeliveryStatus.PENDING,
    description: 'Delivery status',
  })
  @IsEnum(DeliveryStatus)
  @IsOptional()
  status?: DeliveryStatus;

  @ApiPropertyOptional({
    example: '2025-11-18T14:30:00Z',
    description: 'Estimated delivery time',
  })
  @IsDateString()
  @IsOptional()
  estimatedDeliveryTime?: string;

  @ApiProperty({
    example: 200.00,
    description: 'Delivery fee',
  })
  @IsNumber()
  @Min(0)
  deliveryFee: number;

  @ApiPropertyOptional({
    example: 5.5,
    description: 'Distance in kilometers',
  })
  @IsNumber()
  @Min(0)
  @IsOptional()
  distanceKm?: number;

  @ApiProperty({
    example: 'Jane Doe',
    description: 'Customer name',
  })
  @IsString()
  customerName: string;

  @ApiProperty({
    example: '+254723456789',
    description: 'Customer phone number',
  })
  @IsString()
  customerPhone: string;

  @ApiPropertyOptional({
    example: 'Ring the doorbell twice, apartment 4B',
    description: 'Delivery instructions from customer',
  })
  @IsString()
  @IsOptional()
  deliveryInstructions?: string;
}