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
import { RoomBookingService } from './room-booking.service';
import { CreateRoomBookingDto } from './dto/create-room-booking.dto';
import { UpdateRoomBookingDto } from './dto/update-room-booking.dto';
import { RoomBookingStatus } from '../common/enums/room-booking-status.enum';

@Controller('room-booking')
export class RoomBookingController {
  constructor(private readonly roomBookingService: RoomBookingService) {}

  @Post()
  create(@Body() createRoomBookingDto: CreateRoomBookingDto) {
    return this.roomBookingService.create(createRoomBookingDto);
  }

  @Get()
  findAll(@Query('status') status?: RoomBookingStatus) {
    if (status) {
      return this.roomBookingService.findByStatus(status);
    }
    return this.roomBookingService.findAll();
  }

  @Get('upcoming')
  findUpcoming() {
    return this.roomBookingService.findUpcoming();
  }

  @Get('current-guests')
  findCurrentGuests() {
    return this.roomBookingService.findCurrentGuests();
  }

  @Get('room/:roomId')
  findByRoom(@Param('roomId') roomId: string) {
    return this.roomBookingService.findByRoom(roomId);
  }

  @Get('user/:userId')
  findByUser(@Param('userId') userId: string) {
    return this.roomBookingService.findByUser(userId);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.roomBookingService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateRoomBookingDto: UpdateRoomBookingDto,
  ) {
    return this.roomBookingService.update(id, updateRoomBookingDto);
  }

  @Patch(':id/check-in')
  checkIn(@Param('id') id: string) {
    return this.roomBookingService.checkIn(id);
  }

  @Patch(':id/check-out')
  checkOut(@Param('id') id: string) {
    return this.roomBookingService.checkOut(id);
  }

  @Patch(':id/cancel')
  cancel(@Param('id') id: string) {
    return this.roomBookingService.cancel(id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.roomBookingService.remove(id);
  }
}