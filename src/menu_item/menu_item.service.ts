import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateMenuItemDto } from './dto/create-menu_item.dto';
import { UpdateMenuItemDto } from './dto/update-menu_item.dto';
import { MenuItemEntity } from './entities/menu_item.entity';

@Injectable()
export class MenuItemService {
  constructor(
    @InjectRepository(MenuItemEntity) 
    private menuItemRepository: Repository<MenuItemEntity>, 
  ) {}

  async create(createMenuItemDto: CreateMenuItemDto) {
    const existing = await this.menuItemRepository.findOne({
      where: {
        name: createMenuItemDto.name,
        restaurantId: createMenuItemDto.restaurantId,
      },
    });

    if (existing) {
      throw new ConflictException('Menu item already exists in this restaurant');
    }

    const menuItem = this.menuItemRepository.create(createMenuItemDto);
    return await this.menuItemRepository.save(menuItem);
  }

  async findAll() {
    return await this.menuItemRepository.find({
      where: { isActive: true },
      relations: ['category', 'restaurant'],
      order: { displayOrder: 'ASC', name: 'ASC' },
    });
  }

  async findOne(id: string) {
    const menuItem = await this.menuItemRepository.findOne({
      where: { id },
      relations: ['category', 'restaurant'],
    });

    if (!menuItem) {
      throw new NotFoundException('Menu item not found');
    }

    return menuItem;
  }

  async findByRestaurant(restaurantId: string) {
    return await this.menuItemRepository.find({
      where: { restaurantId, isActive: true, isAvailable: true },
      relations: ['category'],
      order: { displayOrder: 'ASC', name: 'ASC' },
    });
  }

  async findByCategory(categoryId: string) {
    return await this.menuItemRepository.find({
      where: { categoryId, isActive: true, isAvailable: true },
      order: { displayOrder: 'ASC', name: 'ASC' },
    });
  }

  async update(id: string, updateMenuItemDto: UpdateMenuItemDto) {
    const menuItem = await this.findOne(id);
    Object.assign(menuItem, updateMenuItemDto);
    return await this.menuItemRepository.save(menuItem);
  }

  async toggleAvailability(id: string) {
    const menuItem = await this.findOne(id); 
    menuItem.isAvailable = !menuItem.isAvailable; 
    return await this.menuItemRepository.save(menuItem);
  }

  async remove(id: string) {
    const menuItem = await this.findOne(id); 
    menuItem.isActive = false; 
    return await this.menuItemRepository.save(menuItem);
  }
}