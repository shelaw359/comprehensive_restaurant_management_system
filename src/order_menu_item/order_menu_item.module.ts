import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderMenuItemService } from './order_menu_item.service';
import { OrderMenuItemController } from './order_menu_item.controller';
import { OrderMenuItem } from './entities/order_menu_item.entity';
import { MenuItemEntity } from '../menu_item/entities/menu_item.entity';
import { OrderModule } from '../order/order.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([OrderMenuItem, MenuItemEntity]),
    OrderModule, // Import OrderModule to use OrderService
  ],
  controllers: [OrderMenuItemController],
  providers: [OrderMenuItemService],
  exports: [OrderMenuItemService],
})
export class OrderMenuItemModule {}