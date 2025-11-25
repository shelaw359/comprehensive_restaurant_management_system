import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCityDto } from './dto/create-city.dto';
import { UpdateCityDto } from './dto/update-city.dto';
import { City } from './entities/city.entity';

@Injectable()
export class CityService {
  constructor(
    @InjectRepository(City)
    private cityRepository: Repository<City>,
  ) {}

  async create(createCityDto: CreateCityDto) {
    const existing = await this.cityRepository.findOne({
      where: {
        name: createCityDto.name,
        countyId: createCityDto.countyId,
      },
    });

    if (existing) {
      throw new ConflictException('City already exists in this county');
    }

    const city = this.cityRepository.create(createCityDto);
    return await this.cityRepository.save(city);
  }

  async findAll() {
    return await this.cityRepository.find({
      where: { isActive: true },
      relations: ['county'],
      order: { name: 'ASC' },
    });
  }

  async findOne(id: string) {
    const city = await this.cityRepository.findOne({
      where: { id },
      relations: ['county', 'addresses'],
    });

    if (!city) {
      throw new NotFoundException('City not found');
    }

    return city;
  }

  async findByCounty(countyId: string) {
    return await this.cityRepository.find({
      where: { countyId, isActive: true },
      order: { name: 'ASC' },
    });
  }

  async update(id: string, updateCityDto: UpdateCityDto) {
    const city = await this.findOne(id);
    Object.assign(city, updateCityDto);
    return await this.cityRepository.save(city);
  }

  async remove(id: string) {
    const city = await this.findOne(id);
    city.isActive = false;
    return await this.cityRepository.save(city);
  }
}