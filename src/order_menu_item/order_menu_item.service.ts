import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateOrderMenuItemDto } from './dto/create-order_menu_item.dto';
import { UpdateOrderMenuItemDto } from './dto/update-order_menu_item.dto';
import { OrderMenuItem } from './entities/order_menu_item.entity';
import { MenuItemEntity } from '../menu_item/entities/menu_item.entity';
import { OrderService } from '../order/order.service';

@Injectable()
export class OrderMenuItemService {
  constructor(
    @InjectRepository(OrderMenuItem)
    private orderMenuItemRepository: Repository<OrderMenuItem>,
    @InjectRepository(MenuItemEntity)
    private menuItemRepository: Repository<MenuItemEntity>,
    private orderService: OrderService,
  ) {}

  async create(createOrderMenuItemDto: CreateOrderMenuItemDto) {
    // Get menu item to fetch price
    const menuItem = await this.menuItemRepository.findOne({
      where: { id: createOrderMenuItemDto.menuItemId },
    });

    if (!menuItem) {
      throw new NotFoundException('Menu item not found');
    }

    const unitPrice = menuItem.price;
    const totalPrice = unitPrice * createOrderMenuItemDto.quantity;

    const orderMenuItem = this.orderMenuItemRepository.create({
      ...createOrderMenuItemDto,
      unitPrice,
      totalPrice,
    });

    const saved = await this.orderMenuItemRepository.save(orderMenuItem);

    // Update order totals
    await this.updateOrderTotals(createOrderMenuItemDto.orderId);

    return saved;
  }

  async findAll() {
    return await this.orderMenuItemRepository.find({
      relations: ['order', 'menuItem'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string) {
    const orderMenuItem = await this.orderMenuItemRepository.findOne({
      where: { id },
      relations: ['order', 'menuItem'],
    });

    if (!orderMenuItem) {
      throw new NotFoundException('Order menu item not found');
    }

    return orderMenuItem;
  }

  async findByOrder(orderId: string) {
    return await this.orderMenuItemRepository.find({
      where: { orderId },
      relations: ['menuItem'],
      order: { createdAt: 'ASC' },
    });
  }

  async update(id: string, updateOrderMenuItemDto: UpdateOrderMenuItemDto) {
    const orderMenuItem = await this.findOne(id);

    // If quantity changed, recalculate total
    if (updateOrderMenuItemDto.quantity) {
      orderMenuItem.quantity = updateOrderMenuItemDto.quantity;
      orderMenuItem.totalPrice = orderMenuItem.unitPrice * orderMenuItem.quantity;
    }

    if (updateOrderMenuItemDto.notes !== undefined) {
      orderMenuItem.notes = updateOrderMenuItemDto.notes;
    }

    const saved = await this.orderMenuItemRepository.save(orderMenuItem);

    // Update order totals
    await this.updateOrderTotals(orderMenuItem.orderId);

    return saved;
  }

  async remove(id: string) {
    const orderMenuItem = await this.findOne(id);
    const orderId = orderMenuItem.orderId;

    await this.orderMenuItemRepository.remove(orderMenuItem);

    // Update order totals after removing item
    await this.updateOrderTotals(orderId);

    return { message: 'Order item removed successfully' };
  }

  private async updateOrderTotals(orderId: string) {
    // Get all items for this order
    const items = await this.orderMenuItemRepository.find({
      where: { orderId },
    });

    // Calculate subtotal
    const subtotal = items.reduce((sum, item) => sum + Number(item.totalPrice), 0);

    // Update order totals
    await this.orderService.updateTotals(orderId, subtotal);
  }
}