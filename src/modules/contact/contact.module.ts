import { Module } from '@nestjs/common';
import { ContactController } from './contact.controller';
import { ApiService } from '../../services/api.service';

@Module({
  controllers: [ContactController],
  providers: [ApiService]
})
export class ContactModule {}
