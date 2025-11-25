import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CountyService } from './county.service';
import { CountyController } from './county.controller';
import { County } from './entities/county.entity';

@Module({
  imports: [TypeOrmModule.forFeature([County])],
  controllers: [CountyController],
  providers: [CountyService],
  exports: [CountyService],
})
export class CountyModule {}