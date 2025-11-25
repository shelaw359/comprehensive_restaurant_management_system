import { IsNotEmpty, IsString, IsUUID, IsOptional, IsInt, Min, Length } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateCategoryDto {
  @ApiProperty({ example: 'Pizzas' })
  @IsNotEmpty()
  @IsString()
  @Length(2, 100)
  name: string;

  @ApiPropertyOptional({ example: 'Delicious Italian pizzas' })
  @IsOptional()
  @IsString()
  @Length(1, 500)
  description?: string;

  @ApiPropertyOptional({ example: 'https://example.com/pizza.jpg' })
  @IsOptional()
  @IsString()
  imageUrl?: string;

  @ApiPropertyOptional({ example: 1 })
  @IsOptional()
  @IsInt()
  @Min(0)
  displayOrder?: number;

  @ApiProperty({ example: 'uuid-of-restaurant' })
  @IsNotEmpty()
  @IsUUID()
  restaurantId: string;
}