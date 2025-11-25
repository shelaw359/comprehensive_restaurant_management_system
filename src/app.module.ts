// src/app.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller'; 
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { CountyModule } from './county/county.module';
import { CityModule } from './city/city.module';
import { AddressModule } from './address/address.module';
import { RestaurantModule } from './restaurant/restaurant.module';
import { ReviewModule } from './review/review.module';
import { CategoryModule } from './category/category.module';
import { MenuItemModule } from './menu_item/menu_item.module';
import { StaffModule } from './staff/staff.module';
import { TableModule } from './table/table.module';
import { ReservationModule } from './reservation/reservation.module';
import { OrderModule } from './order/order.module';
import { OrderMenuItemModule } from './order_menu_item/order_menu_item.module';
import { PaymentModule } from './payment/payment.module';
import { InvoiceModule } from './invoice/invoice.module';
import { DriverModule } from './driver/driver.module';
import { DeliveryModule } from './delivery/delivery.module';
import { SupplierModule } from './supplier/supplier.module';
import { InventoryItemModule } from './inventory-item/inventory-item.module';
import { StockTransactionModule } from './stock-transaction/stock-transaction.module';
import { RoomTypeModule } from './room-type/room-type.module';
import { RoomModule } from './room/room.module';
import { RoomBookingModule } from './room-booking/room-booking.module';
import { NotificationModule } from './notification/notification.module';
import { ActivityLogModule } from './activity-log/activity-log.module';
import { AuthModule } from './auth/auth.module';


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        type: 'mssql',
        host: configService.get<string>('DB_HOST') ?? 'localhost',
        port: parseInt(configService.get<string>('DB_PORT') ?? '1433'),
        username: configService.get<string>('DB_USERNAME') ?? 'sa',
        password: configService.get<string>('DB_PASSWORD') ?? '',
        database: configService.get<string>('DB_DATABASE') ?? 'restaurant_db',
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        synchronize: configService.get<string>('NODE_ENV') !== 'production', 
        logging: configService.get<string>('NODE_ENV') !== 'production',
        options: {
          encrypt: false,
          trustServerCertificate: true,
          enableArithAbort: true,
        },
      }),
    }),
    UserModule,
    CountyModule,
    CityModule,
    AddressModule,
    RestaurantModule,
    ReviewModule,
    CategoryModule,
    MenuItemModule,
    StaffModule,
    TableModule,
    ReservationModule,
    OrderModule,
    OrderMenuItemModule,
    PaymentModule,
    InvoiceModule,
    DriverModule,
    DeliveryModule,
    SupplierModule,
    InventoryItemModule,
    StockTransactionModule,
    RoomTypeModule,
    RoomModule,
    RoomBookingModule,
    NotificationModule,
    ActivityLogModule,
    AuthModule,
   
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}