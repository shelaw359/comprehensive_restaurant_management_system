import { IsNotEmpty, IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class RespondReviewDto {
  @ApiProperty({ example: 'Thank you for your feedback!' })
  @IsNotEmpty()
  @IsString()
  @Length(1, 1000)
  staffResponse: string;

  @ApiProperty({ example: 'John Manager' })
  @IsNotEmpty()
  @IsString()
  @Length(1, 100)
  respondedBy: string;
}