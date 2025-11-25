import { IsNotEmpty, IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCountyDto {
  @ApiProperty({ example: 'Nairobi', description: 'County name' })
  @IsNotEmpty()
  @IsString()
  @Length(2, 100)
  name: string;

  @ApiProperty({ example: '047', description: 'County code' })
  @IsNotEmpty()
  @IsString()
  @Length(2, 10)
  code: string;
}