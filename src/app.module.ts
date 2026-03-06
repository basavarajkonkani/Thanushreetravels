import { Module } from '@nestjs/common';
import { HomeModule } from './modules/home/home.module';
import { VehiclesModule } from './modules/vehicles/vehicles.module';
import { PackagesModule } from './modules/packages/packages.module';
import { BookingModule } from './modules/booking/booking.module';
import { ContactModule } from './modules/contact/contact.module';
import { AboutModule } from './modules/about/about.module';
import { ServicesModule } from './modules/services/services.module';

@Module({
  imports: [
    HomeModule,
    VehiclesModule,
    PackagesModule,
    BookingModule,
    ContactModule,
    AboutModule,
    ServicesModule
  ]
})
export class AppModule {}
