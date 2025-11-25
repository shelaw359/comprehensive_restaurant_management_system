import { IsString, IsEnum, IsOptional, IsObject, MaxLength } from 'class-validator';
import {
  NotificationType,
  NotificationChannel,
  NotificationPriority,
} from '../../common/enums';

export class CreateNotificationDto {
  @IsString()
  userId: string;

  @IsString()
  @MaxLength(255)
  title: string;

  @IsString()
  message: string;

  @IsEnum(NotificationType)
  type: NotificationType;

  @IsEnum(NotificationChannel)
  @IsOptional()
  channel?: NotificationChannel;

  @IsEnum(NotificationPriority)
  @IsOptional()
  priority?: NotificationPriority;

  @IsObject()
  @IsOptional()
  data?: Record<string, any>;
}