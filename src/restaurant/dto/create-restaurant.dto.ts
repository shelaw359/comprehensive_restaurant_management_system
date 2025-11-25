import {
  IsNotEmpty,
  IsString,
  IsEmail,
  IsOptional,
  IsUUID,
  Length,
  Matches,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateRestaurantDto {
  @ApiProperty({ example: 'Java House' })
  @IsNotEmpty()
  @IsString()
  @Length(3, 200)
  name: string;

  @ApiPropertyOptional({ example: 'Best coffee and pastries in town' })
  @IsOptional()
  @IsString()
  description?: string;

  @ApiProperty({ example: '+254712345678' })
  @IsNotEmpty()
  @IsString()
  @Matches(/^\+?[1-9]\d{1,14}$/, { message: 'Invalid phone number' })
  phone: string;

  @ApiPropertyOptional({ example: 'info@javahouse.com' })
  @IsOptional()
  @IsEmail()
  email?: string;

  @ApiPropertyOptional({ example: 'https://example.com/logo.png' })
  @IsOptional()
  @IsString()
  logoUrl?: string;

  @ApiPropertyOptional({ example: 'https://example.com/cover.jpg' })
  @IsOptional()
  @IsString()
  coverImageUrl?: string;

  @ApiPropertyOptional({ example: '08:00' })
  @IsOptional()
  @IsString()
  @Matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, { message: 'Invalid time format (HH:mm)' })
  openingTime?: string;

  @ApiPropertyOptional({ example: '22:00' })
  @IsOptional()
  @IsString()
  @Matches(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/, { message: 'Invalid time format (HH:mm)' })
  closingTime?: string;

  @ApiProperty({ example: 'uuid-of-owner' })
  @IsNotEmpty()
  @IsUUID()
  ownerId: string;

  @ApiProperty({ example: 'uuid-of-address' })
  @IsNotEmpty()
  @IsUUID()
  addressId: string;
}