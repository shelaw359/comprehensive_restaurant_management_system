import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery, ApiBearerAuth, ApiResponse } from '@nestjs/swagger';
import { AddressService } from './address.service';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { UserRole } from '../common/enums/user-role.enum';

@ApiTags('Addresses')
@Controller('addresses')
export class AddressController {
  constructor(private readonly addressService: AddressService) {}

  // 🔐 AUTHENTICATED - Any logged-in user can create address
  @Post()
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Create a new address (Authenticated users)' })
  @ApiResponse({ status: 201, description: 'Address created successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  create(@Body() createAddressDto: CreateAddressDto, @Request() req) {
    // Pass userId from JWT token
    return this.addressService.create(createAddressDto, req.user.userId);
  }

  // 👑 ADMIN - Only admin can see all addresses
  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(UserRole.ADMIN)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get all addresses (Admin only)' })
  @ApiQuery({ name: 'cityId', required: false, description: 'Filter by city ID' })
  @ApiResponse({ status: 200, description: 'List of addresses retrieved successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - Admin access required' })
  findAll(@Query('cityId') cityId?: string) {
    if (cityId) {
      return this.addressService.findByCity(cityId);
    }
    return this.addressService.findAll();
  }

  // 🔐 AUTHENTICATED - Get user's own addresses
  @Get('my-addresses')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get current user\'s addresses' })
  @ApiResponse({ status: 200, description: 'User addresses retrieved successfully' })
  getMyAddresses(@Request() req) {
    return this.addressService.findByUserId(req.user.userId);
  }

  // 🔐 OWNER or ADMIN - Can view specific address
  @Get(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Get address by ID (Owner or Admin)' })
  @ApiResponse({ status: 200, description: 'Address retrieved successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - Not your address' })
  @ApiResponse({ status: 404, description: 'Address not found' })
  findOne(@Param('id') id: string, @Request() req) {
    // Pass user object for ownership check
    return this.addressService.findOne(id, req.user);
  }

  // 🔐 OWNER or ADMIN - Can update their own address
  @Patch(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update address (Owner or Admin)' })
  @ApiResponse({ status: 200, description: 'Address updated successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - Not your address' })
  @ApiResponse({ status: 404, description: 'Address not found' })
  update(
    @Param('id') id: string,
    @Body() updateAddressDto: UpdateAddressDto,
    @Request() req,
  ) {
    // Pass user object for ownership check
    return this.addressService.update(id, updateAddressDto, req.user);
  }

  // 🔐 OWNER or ADMIN - Can delete their own address
  @Delete(':id')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Delete address (Owner or Admin)' })
  @ApiResponse({ status: 200, description: 'Address deleted successfully' })
  @ApiResponse({ status: 403, description: 'Forbidden - Not your address' })
  @ApiResponse({ status: 404, description: 'Address not found' })
  remove(@Param('id') id: string, @Request() req) {
    // Pass user object for ownership check
    return this.addressService.remove(id, req.user);
  }
}