import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateCountyDto } from './dto/create-county.dto';
import { UpdateCountyDto } from './dto/update-county.dto';
import { County } from './entities/county.entity';

@Injectable()
export class CountyService {
  constructor(
    @InjectRepository(County)
    private countyRepository: Repository<County>,
  ) {}

  async create(createCountyDto: CreateCountyDto) {
    const existing = await this.countyRepository.findOne({
      where: [
        { name: createCountyDto.name },
        { code: createCountyDto.code },
      ],
    });

    if (existing) {
      throw new ConflictException('County name or code already exists');
    }

    const county = this.countyRepository.create(createCountyDto);
    return await this.countyRepository.save(county);
  }

  async findAll() {
    return await this.countyRepository.find({
      where: { isActive: true },
      order: { name: 'ASC' },
    });
  }

  async findOne(id: string) {
    const county = await this.countyRepository.findOne({
      where: { id },
      relations: ['cities'],
    });

    if (!county) {
      throw new NotFoundException('County not found');
    }

    return county;
  }

  async update(id: string, updateCountyDto: UpdateCountyDto) {
    const county = await this.findOne(id);
    Object.assign(county, updateCountyDto);
    return await this.countyRepository.save(county);
  }

  async remove(id: string) {
    const county = await this.findOne(id);
    county.isActive = false;
    return await this.countyRepository.save(county);
  }
}