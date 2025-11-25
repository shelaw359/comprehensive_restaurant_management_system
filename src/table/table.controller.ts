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
import { TableService } from './table.service';
import { CreateTableDto } from './dto/create-table.dto';
import { UpdateTableDto } from './dto/update-table.dto';

@ApiTags('Tables')
@Controller('tables')
export class TableController {
  constructor(private readonly tableService: TableService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new table' })
  create(@Body() createTableDto: CreateTableDto) {
    return this.tableService.create(createTableDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all tables' })
  @ApiQuery({ name: 'restaurantId', required: false })
  findAll(@Query('restaurantId') restaurantId?: string) {
    if (restaurantId) {
      return this.tableService.findByRestaurant(restaurantId);
    }
    return this.tableService.findAll();
  }

  @Get('available')
  @ApiOperation({ summary: 'Get available tables' })
  @ApiQuery({ name: 'restaurantId', required: true })
  @ApiQuery({ name: 'capacity', required: false })
  findAvailable(
    @Query('restaurantId') restaurantId: string,
    @Query('capacity') capacity?: number,
  ) {
    return this.tableService.findAvailableTables(restaurantId, capacity);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a table by ID' })
  findOne(@Param('id') id: string) {
    return this.tableService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a table' })
  update(@Param('id') id: string, @Body() updateTableDto: UpdateTableDto) {
    return this.tableService.update(id, updateTableDto);
  }

  @Patch(':id/status')
  @ApiOperation({ summary: 'Update table status' })
  updateStatus(
    @Param('id') id: string,
    @Body('status') status: 'available' | 'occupied' | 'reserved' | 'maintenance',
  ) {
    return this.tableService.updateStatus(id, status);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Soft delete a table' })
  remove(@Param('id') id: string) {
    return this.tableService.remove(id);
  }
}