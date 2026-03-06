import { Controller, Get, Render } from '@nestjs/common';

@Controller('services')
export class ServicesController {
  @Get()
  @Render('services')
  getServicesPage() {
    return {
      title: 'Our Services - Thanushree Travels'
    };
  }
}
