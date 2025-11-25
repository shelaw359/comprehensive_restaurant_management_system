import { IsNotEmpty, IsString, IsOptional, IsNumber, Length } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateAddressDto {
  @ApiProperty({ example: 'Moi Avenue' })
  @IsNotEmpty()
  @IsString()
  @Length(3, 255)
  street: string;

  @ApiPropertyOptional({ example: 'Kileleshwa Building' })
  @IsOptional()
  @IsString()
  @Length(1, 100)
  building?: string;

  @ApiPropertyOptional({ example: 'Apt 4B' })
  @IsOptional()
  @IsString()
  @Length(1, 50)
  apartmentNumber?: string;

  @ApiPropertyOptional({ example: '00100' })
  @IsOptional()
  @IsString()
  @Length(3, 20)
  postalCode?: string;

  @ApiPropertyOptional({ example: -1.286389 })
  @IsOptional()
  @IsNumber()
  latitude?: number;

  @ApiPropertyOptional({ example: 36.817223 })
  @IsOptional()
  @IsNumber()
  longitude?: number;

  @ApiProperty({ example: '24F40754-8EC9-F011-B3C7-A4C4940DC21B' })
  @IsNotEmpty()
  @IsString() // ← Changed from @IsUUID() to @IsString()
  @Length(36, 36) // ← Add length validation for UUID format
  cityId: string;
}