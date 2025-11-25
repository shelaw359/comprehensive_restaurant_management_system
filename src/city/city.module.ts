import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm'; // ← Add this
import { CityService } from './city.service';
import { CityController } from './city.controller';
import { City } from './entities/city.entity'; // ← Add this

@Module({
  imports: [
    TypeOrmModule.forFeature([City]), // ← Add this
  ],
  controllers: [CityController],
  providers: [CityService],
  exports: [CityService],
})
export class CityModule {}