import { Module } from '@nestjs/common';
import { PackagesController } from './packages.controller';
import { ApiService } from '../../services/api.service';

@Module({
  controllers: [PackagesController],
  providers: [ApiService]
})
export class PackagesModule {}
