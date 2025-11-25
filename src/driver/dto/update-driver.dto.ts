import { PartialType } from '@nestjs/swagger';
import { CreateDriverDto } from './create-driver.dto';
import { IsEnum, IsNumber, IsOptional, Min, Max } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';
import { DriverStatus } from '../../common/enums/driver-status.enum';

export class UpdateDriverDto extends PartialType(CreateDriverDto) {
  @ApiPropertyOptional({
    enum: DriverStatus,
    example: DriverStatus.ON_DELIVERY,
    description: 'Update driver status',
  })
  @IsEnum(DriverStatus)
  @IsOptional()
  status?: DriverStatus;

  @ApiPropertyOptional({
    example: -1.286389,
    description: 'Update current latitude',
  })
  @IsNumber()
  @IsOptional()
  currentLatitude?: number;

  @ApiPropertyOptional({
    example: 36.817223,
    description: 'Update current longitude',
  })
  @IsNumber()
  @IsOptional()
  currentLongitude?: number;

  @ApiPropertyOptional({
    example: 4.5,
    description: 'Driver rating (0-5)',
  })
  @IsNumber()
  @Min(0)
  @Max(5)
  @IsOptional()
  rating?: number;
}