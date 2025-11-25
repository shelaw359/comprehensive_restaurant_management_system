import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { CountyService } from './county.service';
import { CreateCountyDto } from './dto/create-county.dto';
import { UpdateCountyDto } from './dto/update-county.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../common/enums/user-role.enum';

@ApiTags('Counties')
@Controller('counties')
export class CountyController {
  constructor(private readonly countyService: CountyService) {}

  // 👑 ADMIN ONLY - Create county
  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new county (Admin only)' })
  @ApiResponse({ status: 201, description: 'County created successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - Admin access required' })
  create(@Body() createCountyDto: CreateCountyDto) {
    return this.countyService.create(createCountyDto);
  }

  // 🌐 PUBLIC - Get all counties
  @Get()
  @ApiOperation({ summary: 'Get all active counties' })
  @ApiResponse({ status: 200, description: 'List of counties retrieved successfully' })
  findAll() {
    return this.countyService.findAll();
  }

  // 🌐 PUBLIC - Get single county
  @Get(':id')
  @ApiOperation({ summary: 'Get a county by ID with cities' })
  @ApiResponse({ status: 200, description: 'County retrieved successfully' })
  @ApiResponse({ status: 404, description: 'County not found' })
  findOne(@Param('id') id: string) {
    return this.countyService.findOne(id);
  }

  // 👑 ADMIN ONLY - Update county
  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update a county (Admin only)' })
  @ApiResponse({ status: 200, description: 'County updated successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - Admin access required' })
  @ApiResponse({ status: 404, description: 'County not found' })
  update(@Param('id') id: string, @Body() updateCountyDto: UpdateCountyDto) {
    return this.countyService.update(id, updateCountyDto);
  }

  // 👑 ADMIN ONLY - Delete county
  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Soft delete a county (Admin only)' })
  @ApiResponse({ status: 200, description: 'County deleted successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - Admin access required' })
  @ApiResponse({ status: 404, description: 'County not found' })
  remove(@Param('id') id: string) {
    return this.countyService.remove(id);
  }
}