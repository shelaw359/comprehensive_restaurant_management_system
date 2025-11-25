import {
  IsString,
  IsEnum,
  IsOptional,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { ActivityAction } from '../../common/enums/activity-action.enum';

export class CreateActivityLogDto {
  @ApiPropertyOptional({
    example: 'user-uuid-123',
    description: 'User who performed the action',
  })
  @IsString()
  @IsOptional()
  userId?: string;

  @ApiProperty({
    enum: ActivityAction,
    example: ActivityAction.CREATE,
    description: 'Type of action performed',
  })
  @IsEnum(ActivityAction)
  action: ActivityAction;

  @ApiProperty({
    example: 'menu_item',
    description: 'Type of entity affected',
  })
  @IsString()
  entityType: string;

  @ApiPropertyOptional({
    example: 'item-uuid-456',
    description: 'ID of the entity affected',
  })
  @IsString()
  @IsOptional()
  entityId?: string;

  @ApiPropertyOptional({
    example: 'User updated menu item price from 800 to 850',
    description: 'Human-readable description',
  })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiPropertyOptional({
    example: '192.168.1.1',
    description: 'IP address of user',
  })
  @IsString()
  @IsOptional()
  ipAddress?: string;

  @ApiPropertyOptional({
    example: '{"oldValues":{"price":800},"newValues":{"price":850}}',
    description: 'Additional metadata as JSON string',
  })
  @IsString()
  @IsOptional()
  metadata?: string;  // ← STRING type, not object!
}