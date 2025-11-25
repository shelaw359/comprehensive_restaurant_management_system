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
import { OrderMenuItemService } from './order_menu_item.service';
import { CreateOrderMenuItemDto } from './dto/create-order_menu_item.dto';
import { UpdateOrderMenuItemDto } from './dto/update-order_menu_item.dto';

@ApiTags('Order Menu Items')
@Controller('order-menu-items')
export class OrderMenuItemController {
  constructor(private readonly orderMenuItemService: OrderMenuItemService) {}

  @Post()
  @ApiOperation({ summary: 'Add a menu item to an order' })
  create(@Body() createOrderMenuItemDto: CreateOrderMenuItemDto) {
    return this.orderMenuItemService.create(createOrderMenuItemDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all order menu items' })
  @ApiQuery({ name: 'orderId', required: false })
  findAll(@Query('orderId') orderId?: string) {
    if (orderId) {
      return this.orderMenuItemService.findByOrder(orderId);
    }
    return this.orderMenuItemService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an order menu item by ID' })
  findOne(@Param('id') id: string) {
    return this.orderMenuItemService.findOne(id); // ← Fixed: No +
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update an order menu item' })
  update(@Param('id') id: string, @Body() updateOrderMenuItemDto: UpdateOrderMenuItemDto) {
    return this.orderMenuItemService.update(id, updateOrderMenuItemDto); // ← Fixed: No +
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Remove an item from an order' })
  remove(@Param('id') id: string) {
    return this.orderMenuItemService.remove(id); // ← Fixed: No +
  }
}