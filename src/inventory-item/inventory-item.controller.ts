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
import { InventoryItemService } from './inventory-item.service';
import { CreateInventoryItemDto } from './dto/create-inventory-item.dto';
import { UpdateInventoryItemDto } from './dto/update-inventory-item.dto';
import { InventoryCategory } from '../common/enums/inventory-category.enum';

@Controller('inventory-item')
export class InventoryItemController {
  constructor(private readonly inventoryItemService: InventoryItemService) {}

  @Post()
  create(@Body() createInventoryItemDto: CreateInventoryItemDto) {
    return this.inventoryItemService.create(createInventoryItemDto);
  }

  @Get()
  findAll(@Query('category') category?: InventoryCategory) {
    if (category) {
      return this.inventoryItemService.findByCategory(category);
    }
    return this.inventoryItemService.findAll();
  }

  @Get('low-stock')
  findLowStock(@Query('restaurantId') restaurantId?: string) {
    return this.inventoryItemService.findLowStock(restaurantId);
  }

  @Get('out-of-stock')
  findOutOfStock(@Query('restaurantId') restaurantId?: string) {
    return this.inventoryItemService.findOutOfStock(restaurantId);
  }

  @Get('restaurant/:restaurantId')
  findByRestaurant(@Param('restaurantId') restaurantId: string) {
    return this.inventoryItemService.findByRestaurant(restaurantId);
  }

  @Get('supplier/:supplierId')
  findBySupplier(@Param('supplierId') supplierId: string) {
    return this.inventoryItemService.findBySupplier(supplierId);
  }

  @Get('sku/:sku')
  findBySku(@Param('sku') sku: string) {
    return this.inventoryItemService.findBySku(sku);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.inventoryItemService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateInventoryItemDto: UpdateInventoryItemDto,
  ) {
    return this.inventoryItemService.update(id, updateInventoryItemDto);
  }

  @Patch(':id/stock')
  updateStock(@Param('id') id: string, @Body() body: { quantity: number }) {
    return this.inventoryItemService.updateStock(id, body.quantity);
  }

  @Patch(':id/adjust')
  adjustStock(@Param('id') id: string, @Body() body: { adjustment: number }) {
    return this.inventoryItemService.adjustStock(id, body.adjustment);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.inventoryItemService.remove(id);
  }
}