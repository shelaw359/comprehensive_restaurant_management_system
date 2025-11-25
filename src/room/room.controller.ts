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
import { RoomService } from './room.service';
import { CreateRoomDto } from './dto/create-room.dto';
import { UpdateRoomDto } from './dto/update-room.dto';
import { RoomStatus } from '../common/enums/room-status.enum';

@Controller('room')
export class RoomController {
  constructor(private readonly roomService: RoomService) {}

  @Post()
  create(@Body() createRoomDto: CreateRoomDto) {
    return this.roomService.create(createRoomDto);
  }

  @Get()
  findAll(@Query('status') status?: RoomStatus) {
    if (status) {
      return this.roomService.findByStatus(status);
    }
    return this.roomService.findAll();
  }

  @Get('available')
  findAvailable(@Query('restaurantId') restaurantId?: string) {
    return this.roomService.findAvailableRooms(restaurantId);
  }

  @Get('restaurant/:restaurantId')
  findByRestaurant(@Param('restaurantId') restaurantId: string) {
    return this.roomService.findByRestaurant(restaurantId);
  }

  @Get('room-type/:roomTypeId')
  findByRoomType(@Param('roomTypeId') roomTypeId: string) {
    return this.roomService.findByRoomType(roomTypeId);
  }

  @Get('number/:roomNumber')
  findByRoomNumber(@Param('roomNumber') roomNumber: string) {
    return this.roomService.findByRoomNumber(roomNumber);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.roomService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRoomDto: UpdateRoomDto) {
    return this.roomService.update(id, updateRoomDto);
  }

  @Patch(':id/status')
  updateStatus(@Param('id') id: string, @Body() body: { status: RoomStatus }) {
    return this.roomService.updateStatus(id, body.status);
  }

  @Patch(':id/cleaned')
  markAsCleaned(@Param('id') id: string) {
    return this.roomService.markAsCleaned(id);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.roomService.remove(id);
  }
}