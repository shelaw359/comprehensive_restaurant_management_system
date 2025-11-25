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
import { DeliveryService } from './delivery.service';
import { CreateDeliveryDto } from './dto/create-delivery.dto';
import { UpdateDeliveryDto } from './dto/update-delivery.dto';
import { DeliveryStatus } from '../common/enums/delivery-status.enum';

@Controller('delivery')
export class DeliveryController {
  constructor(private readonly deliveryService: DeliveryService) {}

  @Post()
  create(@Body() createDeliveryDto: CreateDeliveryDto) {
    return this.deliveryService.create(createDeliveryDto);
  }

  @Get()
  findAll(@Query('status') status?: DeliveryStatus) {
    if (status) {
      return this.deliveryService.findByStatus(status);
    }
    return this.deliveryService.findAll();
  }

  @Get('active')
  findActiveDeliveries() {
    return this.deliveryService.findActiveDeliveries();
  }

  @Get('order/:orderId')
  findByOrder(@Param('orderId') orderId: string) {
    return this.deliveryService.findByOrder(orderId);
  }

  @Get('driver/:driverId')
  findByDriver(@Param('driverId') driverId: string) {
    return this.deliveryService.findByDriver(driverId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.deliveryService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateDeliveryDto: UpdateDeliveryDto,
  ) {
    return this.deliveryService.update(id, updateDeliveryDto);
  }

  @Patch(':id/assign-driver')
  assignDriver(
    @Param('id') id: string,
    @Body() body: { driverId: string },
  ) {
    return this.deliveryService.assignDriver(id, body.driverId);
  }

  @Patch(':id/picked-up')
  markAsPickedUp(@Param('id') id: string) {
    return this.deliveryService.markAsPickedUp(id);
  }

  @Patch(':id/in-transit')
  markAsInTransit(@Param('id') id: string) {
    return this.deliveryService.markAsInTransit(id);
  }

  @Patch(':id/delivered')
  markAsDelivered(
    @Param('id') id: string,
    @Body() body: { driverNotes?: string },
  ) {
    return this.deliveryService.markAsDelivered(id, body.driverNotes);
  }

  @Patch(':id/failed')
  markAsFailed(
    @Param('id') id: string,
    @Body() body: { driverNotes: string },
  ) {
    return this.deliveryService.markAsFailed(id, body.driverNotes);
  }

  @Patch(':id/feedback')
  addCustomerFeedback(
    @Param('id') id: string,
    @Body() body: { rating: number; feedback?: string },
  ) {
    return this.deliveryService.addCustomerFeedback(
      id,
      body.rating,
      body.feedback,
    );
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.deliveryService.remove(id);
  }
}