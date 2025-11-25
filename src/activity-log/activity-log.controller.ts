import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { ActivityLogService } from './activity-log.service';
import { CreateActivityLogDto } from './dto/create-activity-log.dto';
import { UpdateActivityLogDto } from './dto/update-activity-log.dto';

@ApiTags('Activity Logs')
@Controller('activity-logs')
export class ActivityLogController {
  constructor(private readonly activityLogService: ActivityLogService) {}

  @Post()
  @ApiOperation({ summary: 'Create activity log' })
  @ApiResponse({ status: 201, description: 'Activity logged successfully' })
  create(@Body() createActivityLogDto: CreateActivityLogDto) {
    return this.activityLogService.create(createActivityLogDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all activity logs' })
  @ApiResponse({ status: 200, description: 'Returns all activity logs' })
  findAll() {
    return this.activityLogService.findAll();
  }

  @Get('user/:userId')
  @ApiOperation({ summary: 'Get activity logs by user' })
  @ApiParam({ name: 'userId', description: 'User ID' })
  @ApiResponse({ status: 200, description: 'Returns user activity logs' })
  findByUser(@Param('userId') userId: string) {
    return this.activityLogService.findByUser(userId);
  }

  @Get('entity')
  @ApiOperation({ summary: 'Get activity logs by entity' })
  @ApiQuery({ name: 'entityType', required: true, description: 'Entity type' })
  @ApiQuery({ name: 'entityId', required: true, description: 'Entity ID' })
  @ApiResponse({ status: 200, description: 'Returns entity activity logs' })
  findByEntity(
    @Query('entityType') entityType: string,
    @Query('entityId') entityId: string,
  ) {
    return this.activityLogService.findByEntity(entityType, entityId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get activity log by ID' })
  @ApiParam({ name: 'id', description: 'Activity log ID' })
  @ApiResponse({ status: 200, description: 'Returns activity log' })
  @ApiResponse({ status: 404, description: 'Activity log not found' })
  findOne(@Param('id') id: string) {
    return this.activityLogService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update activity log' })
  @ApiParam({ name: 'id', description: 'Activity log ID' })
  @ApiResponse({ status: 200, description: 'Activity log updated successfully' })
  update(
    @Param('id') id: string,
    @Body() updateActivityLogDto: UpdateActivityLogDto,
  ) {
    return this.activityLogService.update(id, updateActivityLogDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete activity log' })
  @ApiParam({ name: 'id', description: 'Activity log ID' })
  @ApiResponse({ status: 200, description: 'Activity log deleted successfully' })
  remove(@Param('id') id: string) {
    return this.activityLogService.remove(id);
  }
}