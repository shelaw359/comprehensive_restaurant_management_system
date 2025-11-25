import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';
import { Address } from './entities/address.entity';
import { UserRole } from '../common/enums/user-role.enum';

@Injectable()
export class AddressService {
  constructor(
    @InjectRepository(Address)
    private addressRepository: Repository<Address>,
  ) {}

  // ✅ Create address with userId from JWT token
  async create(createAddressDto: CreateAddressDto, userId: string) {
    const address = this.addressRepository.create({
      ...createAddressDto,
      userId, // Automatically assign from token
    });
    return await this.addressRepository.save(address);
  }

  // 👑 Admin only - Get all addresses
  async findAll() {
    return await this.addressRepository.find({
      where: { isActive: true },
      relations: ['city', 'city.county', 'user'],
      order: { createdAt: 'DESC' },
    });
  }

  // 🔐 Get user's own addresses
  async findByUserId(userId: string) {
    return await this.addressRepository.find({
      where: { userId, isActive: true },
      relations: ['city', 'city.county'],
      order: { createdAt: 'DESC' },
    });
  }

  // 🔐 Find one with ownership check
  async findOne(id: string, user: any) {
    const address = await this.addressRepository.findOne({
      where: { id },
      relations: ['city', 'city.county', 'user'],
    });

    if (!address) {
      throw new NotFoundException('Address not found');
    }

    // Check ownership: only owner or admin can view
    if (address.userId !== user.userId && user.role !== UserRole.ADMIN) {
      throw new ForbiddenException('You can only access your own addresses');
    }

    return address;
  }

  // 👑 Admin only - Find by city
  async findByCity(cityId: string) {
    return await this.addressRepository.find({
      where: { cityId, isActive: true },
      relations: ['city', 'user'],
    });
  }

  // 🔐 Update with ownership check
  async update(id: string, updateAddressDto: UpdateAddressDto, user: any) {
    const address = await this.addressRepository.findOne({
      where: { id },
    });

    if (!address) {
      throw new NotFoundException('Address not found');
    }

    // Check ownership: only owner or admin can update
    if (address.userId !== user.userId && user.role !== UserRole.ADMIN) {
      throw new ForbiddenException('You can only update your own addresses');
    }

    Object.assign(address, updateAddressDto);
    return await this.addressRepository.save(address);
  }

  // 🔐 Delete with ownership check
  async remove(id: string, user: any) {
    const address = await this.addressRepository.findOne({
      where: { id },
    });

    if (!address) {
      throw new NotFoundException('Address not found');
    }

    // Check ownership: only owner or admin can delete
    if (address.userId !== user.userId && user.role !== UserRole.ADMIN) {
      throw new ForbiddenException('You can only delete your own addresses');
    }

    address.isActive = false;
    return await this.addressRepository.save(address);
  }
}