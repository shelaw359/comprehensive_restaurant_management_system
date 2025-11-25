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
import { SupplierService } from './supplier.service';
import { CreateSupplierDto } from './dto/create-supplier.dto';
import { UpdateSupplierDto } from './dto/update-supplier.dto';
import { SupplierStatus } from '../common/enums/supplier-status.enum';

@Controller('supplier')
export class SupplierController {
  constructor(private readonly supplierService: SupplierService) {}

  @Post()
  create(@Body() createSupplierDto: CreateSupplierDto) {
    return this.supplierService.create(createSupplierDto);
  }

  @Get()
  findAll(@Query('status') status?: SupplierStatus) {
    if (status) {
      return this.supplierService.findByStatus(status);
    }
    return this.supplierService.findAll();
  }

  @Get('active')
  findActive() {
    return this.supplierService.findActiveSuppliers();
  }

  @Get('email/:email')
  findByEmail(@Param('email') email: string) {
    return this.supplierService.findByEmail(email);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.supplierService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateSupplierDto: UpdateSupplierDto) {
    return this.supplierService.update(id, updateSupplierDto);
  }

  @Patch(':id/rating')
  updateRating(@Param('id') id: string, @Body() body: { rating: number }) {
    return this.supplierService.updateRating(id, body.rating);
  }

  @Patch(':id/status')
  updateStatus(@Param('id') id: string, @Body() body: { status: SupplierStatus }) {
    return this.supplierService.updateStatus(id, body.status);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.supplierService.remove(id);
  }
}