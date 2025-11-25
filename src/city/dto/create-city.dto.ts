import { IsNotEmpty, IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCityDto {
  @ApiProperty({ example: 'Nairobi' })
  @IsNotEmpty()
  @IsString()
  @Length(2, 100)
  name: string;

  @ApiProperty({ example: '60798CDF-8CC9-F011-B3C7-A4C4940DC21B' })
  @IsNotEmpty()
  @IsString()
  @Length(36, 36)
  countyId: string;
}