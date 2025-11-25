import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateDriverDto } from './dto/create-driver.dto';
import { UpdateDriverDto } from './dto/update-driver.dto';
import { Driver } from './entities/driver.entity';
import { DriverStatus } from '../common/enums/driver-status.enum';

@Injectable()
export class DriverService {
  constructor(
    @InjectRepository(Driver)
    private readonly driverRepository: Repository<Driver>,
  ) {}

  async create(createDriverDto: CreateDriverDto): Promise<Driver> {
    // Check if email already exists
    const existingEmail = await this.driverRepository.findOne({
      where: { email: createDriverDto.email },
    });
    if (existingEmail) {
      throw new BadRequestException('Email already exists');
    }

    // Check if license number already exists
    const existingLicense = await this.driverRepository.findOne({
      where: { licenseNumber: createDriverDto.licenseNumber },
    });
    if (existingLicense) {
      throw new BadRequestException('License number already exists');
    }

    // Check if vehicle plate already exists
    const existingPlate = await this.driverRepository.findOne({
      where: { vehiclePlate: createDriverDto.vehiclePlate },
    });
    if (existingPlate) {
      throw new BadRequestException('Vehicle plate already exists');
    }

    const driver = this.driverRepository.create(createDriverDto);
    return await this.driverRepository.save(driver);
  }

  async findAll(): Promise<Driver[]> {
    return await this.driverRepository.find({
      relations: ['user', 'restaurant', 'deliveries'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Driver> {
    const driver = await this.driverRepository.findOne({
      where: { id },
      relations: ['user', 'restaurant', 'deliveries'],
    });

    if (!driver) {
      throw new NotFoundException(`Driver with ID ${id} not found`);
    }

    return driver;
  }

  async findByStatus(status: DriverStatus): Promise<Driver[]> {
    return await this.driverRepository.find({
      where: { status },
      relations: ['user', 'restaurant'],
      order: { createdAt: 'DESC' },
    });
  }

  async findAvailableDrivers(): Promise<Driver[]> {
    return await this.driverRepository.find({
      where: { 
        status: DriverStatus.AVAILABLE,
        isVerified: true,
      },
      relations: ['restaurant'],
      order: { rating: 'DESC' },
    });
  }

  async findByRestaurant(restaurantId: string): Promise<Driver[]> {
    return await this.driverRepository.find({
      where: { restaurantId },
      relations: ['user', 'deliveries'],
      order: { createdAt: 'DESC' },
    });
  }

  async findByEmail(email: string): Promise<Driver> {
    const driver = await this.driverRepository.findOne({
      where: { email },
      relations: ['user', 'restaurant', 'deliveries'],
    });

    if (!driver) {
      throw new NotFoundException(`Driver with email ${email} not found`);
    }

    return driver;
  }

  async update(id: string, updateDriverDto: UpdateDriverDto): Promise<Driver> {
    const driver = await this.findOne(id);

    // If email is being updated, check for duplicates
    if (updateDriverDto.email && updateDriverDto.email !== driver.email) {
      const existingEmail = await this.driverRepository.findOne({
        where: { email: updateDriverDto.email },
      });
      if (existingEmail) {
        throw new BadRequestException('Email already exists');
      }
    }

    Object.assign(driver, updateDriverDto);
    return await this.driverRepository.save(driver);
  }

  async updateLocation(
    id: string,
    latitude: number,
    longitude: number,
  ): Promise<Driver> {
    const driver = await this.findOne(id);
    driver.currentLatitude = latitude;
    driver.currentLongitude = longitude;
    return await this.driverRepository.save(driver);
  }

  async updateStatus(id: string, status: DriverStatus): Promise<Driver> {
    const driver = await this.findOne(id);
    driver.status = status;
    return await this.driverRepository.save(driver);
  }

  async incrementDeliveries(id: string): Promise<Driver> {
    const driver = await this.findOne(id);
    driver.totalDeliveries += 1;
    return await this.driverRepository.save(driver);
  }

  async updateRating(id: string, newRating: number): Promise<Driver> {
    const driver = await this.findOne(id);
    
    // Calculate new average rating
    const totalRatings = driver.totalDeliveries;
    const currentTotal = driver.rating * totalRatings;
    const newTotal = currentTotal + newRating;
    driver.rating = newTotal / (totalRatings + 1);

    return await this.driverRepository.save(driver);
  }

  async verifyDriver(id: string): Promise<Driver> {
    const driver = await this.findOne(id);
    driver.isVerified = true;
    return await this.driverRepository.save(driver);
  }

  async remove(id: string): Promise<void> {
    const driver = await this.findOne(id);
    await this.driverRepository.remove(driver);
  }
}