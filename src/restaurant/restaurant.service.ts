import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { UpdateRestaurantDto } from './dto/update-restaurant.dto';
import { Restaurant } from './entities/restaurant.entity';

@Injectable()
export class RestaurantService {
  constructor(
    @InjectRepository(Restaurant)
    private restaurantRepository: Repository<Restaurant>,
  ) {}

  async create(createRestaurantDto: CreateRestaurantDto) {
    const existing = await this.restaurantRepository.findOne({
      where: { phone: createRestaurantDto.phone },
    });

    if (existing) {
      throw new ConflictException('Restaurant with this phone already exists');
    }

    const restaurant = this.restaurantRepository.create(createRestaurantDto);
    return await this.restaurantRepository.save(restaurant);
  }

  async findAll() {
    return await this.restaurantRepository.find({
      where: { isActive: true },
      relations: ['owner', 'address', 'address.city', 'address.city.county'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string) {
    const restaurant = await this.restaurantRepository.findOne({
      where: { id },
      relations: ['owner', 'address', 'address.city', 'address.city.county'],
    });

    if (!restaurant) {
      throw new NotFoundException('Restaurant not found');
    }

    return restaurant;
  }

  async findByOwner(ownerId: string) {
    return await this.restaurantRepository.find({
      where: { ownerId, isActive: true },
      relations: ['address'],
    });
  }

  async update(id: string, updateRestaurantDto: UpdateRestaurantDto) {
    const restaurant = await this.findOne(id);
    Object.assign(restaurant, updateRestaurantDto);
    return await this.restaurantRepository.save(restaurant);
  }

  async remove(id: string) {
    const restaurant = await this.findOne(id);
    restaurant.isActive = false;
    return await this.restaurantRepository.save(restaurant);
  }

  async verify(id: string) {
    const restaurant = await this.findOne(id);
    restaurant.isVerified = true;
    return await this.restaurantRepository.save(restaurant);
  }
}