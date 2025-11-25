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
import { DriverService } from './driver.service';
import { CreateDriverDto } from './dto/create-driver.dto';
import { UpdateDriverDto } from './dto/update-driver.dto';
import { DriverStatus } from '../common/enums/driver-status.enum';

@Controller('driver')
export class DriverController {
  constructor(private readonly driverService: DriverService) {}

  @Post()
  create(@Body() createDriverDto: CreateDriverDto) {
    return this.driverService.create(createDriverDto);
  }

  @Get()
  findAll(@Query('status') status?: DriverStatus) {
    if (status) {
      return this.driverService.findByStatus(status);
    }
    return this.driverService.findAll();
  }

  @Get('available')
  findAvailable() {
    return this.driverService.findAvailableDrivers();
  }

  @Get('restaurant/:restaurantId')
  findByRestaurant(@Param('restaurantId') restaurantId: string) {
    return this.driverService.findByRestaurant(restaurantId);
  }

  @Get('email/:email')
  findByEmail(@Param('email') email: string) {
    return this.driverService.findByEmail(email);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.driverService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDriverDto: UpdateDriverDto) {
    return this.driverService.update(id, updateDriverDto);
  }

  @Patch(':id/location')
  updateLocation(
    @Param('id') id: string,
    @Body() body: { latitude: number; longitude: number },
  ) {
    return this.driverService.updateLocation(id, body.latitude, body.longitude);
  }

  @Patch(':id/status')
  updateStatus(
    @Param('id') id: string,
    @Body() body: { status: DriverStatus },
  ) {
    return this.driverService.updateStatus(id, body.status);
  }

  @Patch(':id/verify')
  verifyDriver(@Param('id') id: string) {
    return this.driverService.verifyDriver(id);
  }

  @Patch(':id/rating')
  updateRating(
    @Param('id') id: string,
    @Body() body: { rating: number },
  ) {
    return this.driverService.updateRating(id, body.rating);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.driverService.remove(id);
  }
}