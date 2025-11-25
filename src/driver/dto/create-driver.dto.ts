import {
  IsString,
  IsEmail,
  IsEnum,
  IsUUID,
  IsOptional,
  IsNumber,
  Min,
  Max,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { DriverStatus } from '../../common/enums/driver-status.enum';
import { VehicleType } from '../../common/enums/vehicle-type.enum';

export class CreateDriverDto {
  @ApiPropertyOptional({
    example: 'user-123-abc',
    description: 'User ID if driver has a user account',
  })
  @IsUUID()
  @IsOptional()
  userId?: string;

  @ApiPropertyOptional({
    example: 'restaurant-456-def',
    description: 'Restaurant ID if driver is assigned to specific restaurant',
  })
  @IsUUID()
  @IsOptional()
  restaurantId?: string;

  @ApiProperty({
    example: 'John',
    description: 'Driver first name',
  })
  @IsString()
  firstName: string;

  @ApiProperty({
    example: 'Doe',
    description: 'Driver last name',
  })
  @IsString()
  lastName: string;

  @ApiProperty({
    example: 'john.driver@example.com',
    description: 'Driver email address',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    example: '+254712345678',
    description: 'Driver phone number',
  })
  @IsString()
  phoneNumber: string;

  @ApiProperty({
    example: 'DL123456789',
    description: 'Driver license number',
  })
  @IsString()
  licenseNumber: string;

  @ApiProperty({
    enum: VehicleType,
    example: VehicleType.MOTORCYCLE,
    description: 'Type of vehicle',
  })
  @IsEnum(VehicleType)
  vehicleType: VehicleType;

  @ApiPropertyOptional({
    example: 'Honda CBR 150',
    description: 'Vehicle model',
  })
  @IsString()
  @IsOptional()
  vehicleModel?: string;

  @ApiProperty({
    example: 'KCA 123A',
    description: 'Vehicle plate number',
  })
  @IsString()
  vehiclePlate: string;

  @ApiPropertyOptional({
    enum: DriverStatus,
    example: DriverStatus.AVAILABLE,
    description: 'Driver current status',
  })
  @IsEnum(DriverStatus)
  @IsOptional()
  status?: DriverStatus;

  @ApiPropertyOptional({
    example: -1.286389,
    description: 'Current latitude',
  })
  @IsNumber()
  @IsOptional()
  currentLatitude?: number;

  @ApiPropertyOptional({
    example: 36.817223,
    description: 'Current longitude',
  })
  @IsNumber()
  @IsOptional()
  currentLongitude?: number;
}