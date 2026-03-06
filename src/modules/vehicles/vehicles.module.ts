import { Module } from '@nestjs/common';
import { VehiclesController } from './vehicles.controller';
import { ApiService } from '../../services/api.service';

@Module({
  controllers: [VehiclesController],
  providers: [ApiService]
})
export class VehiclesModule {}
