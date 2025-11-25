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
import { ApiTags, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { StaffService } from './staff.service';
import { CreateStaffDto } from './dto/create-staff.dto';
import { UpdateStaffDto } from './dto/update-staff.dto';

@ApiTags('Staff')
@Controller('staff')
export class StaffController {
  constructor(private readonly staffService: StaffService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new staff member' })
  create(@Body() createStaffDto: CreateStaffDto) {
    return this.staffService.create(createStaffDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all staff members' })
  @ApiQuery({ name: 'restaurantId', required: false })
  @ApiQuery({ name: 'userId', required: false })
  findAll(
    @Query('restaurantId') restaurantId?: string,
    @Query('userId') userId?: string,
  ) {
    if (restaurantId) {
      return this.staffService.findByRestaurant(restaurantId);
    }
    if (userId) {
      return this.staffService.findByUser(userId);
    }
    return this.staffService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a staff member by ID' })
  findOne(@Param('id') id: string) {
    return this.staffService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a staff member' })
  update(@Param('id') id: string, @Body() updateStaffDto: UpdateStaffDto) {
    return this.staffService.update(id, updateStaffDto);
  }

  @Patch(':id/terminate')
  @ApiOperation({ summary: 'Terminate a staff member' })
  terminate(@Param('id') id: string, @Body('terminationDate') terminationDate: string) {
    return this.staffService.terminate(id, terminationDate);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Soft delete a staff member' })
  remove(@Param('id') id: string) {
    return this.staffService.remove(id);
  }
}