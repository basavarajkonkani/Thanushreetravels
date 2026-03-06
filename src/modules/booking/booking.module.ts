import { Module } from '@nestjs/common';
import { BookingController } from './booking.controller';
import { ApiService } from '../../services/api.service';

@Module({
  controllers: [BookingController],
  providers: [ApiService]
})
export class BookingModule {}
