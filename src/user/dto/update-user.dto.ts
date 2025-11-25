import { PartialType } from '@nestjs/swagger';
import { CreateUserDto } from './create-user.dto';
import { IsEnum, IsOptional, IsDateString } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  @ApiPropertyOptional({
    example: '2025-11-23T10:00:00Z',
    description: 'Last login timestamp',
  })
  @IsDateString()
  @IsOptional()
  lastLogin?: string;
}