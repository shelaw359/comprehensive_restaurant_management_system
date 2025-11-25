import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MenuItemService } from './menu_item.service';
import { MenuItemController } from './menu_item.controller';
import { MenuItemEntity } from './entities/menu_item.entity'; // ← Fixed: Use MenuItemEntity

@Module({
  imports: [TypeOrmModule.forFeature([MenuItemEntity])], // ← Fixed: Use MenuItemEntity
  controllers: [MenuItemController],
  providers: [MenuItemService],
  exports: [MenuItemService],
})
export class MenuItemModule {}