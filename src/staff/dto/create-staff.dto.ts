import {
  IsNotEmpty,
  IsEnum,
  IsUUID,
  IsOptional,
  IsNumber,
  IsDateString,
  IsString,
  Min,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { StaffRole } from '../../common/enums';

export class CreateStaffDto {
  @ApiProperty({ enum: StaffRole, example: StaffRole.WAITER })
  @IsNotEmpty()
  @IsEnum(StaffRole)
  staffRole: StaffRole;

  @ApiPropertyOptional({ example: 3000.00 })
  @IsOptional()
  @IsNumber()
  @Min(0)
  salary?: number;

  @ApiProperty({ example: '2024-01-15' })
  @IsNotEmpty()
  @IsDateString()
  hireDate: string;

  @ApiPropertyOptional({ example: 'morning' })
  @IsOptional()
  @IsString()
  shift?: string;

  @ApiProperty({ example: 'uuid-of-user' })
  @IsNotEmpty()
  @IsUUID()
  userId: string;

  @ApiProperty({ example: 'uuid-of-restaurant' })
  @IsNotEmpty()
  @IsUUID()
  restaurantId: string;
}