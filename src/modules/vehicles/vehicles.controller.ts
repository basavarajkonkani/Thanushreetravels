import { Controller, Get, Render } from '@nestjs/common';
import { ApiService } from '../../services/api.service';

@Controller('vehicles')
export class VehiclesController {
  constructor(private readonly apiService: ApiService) {}

  @Get()
  @Render('vehicles')
  async getVehicles() {
    try {
      const vehicles = await this.apiService.getVehicles();
      
      return {
        title: 'Our Vehicle Fleet - Thanushree Travels',
        vehicles
      };
    } catch (error) {
      console.error('Error loading vehicles page:', error);
      return {
        title: 'Our Vehicle Fleet - Thanushree Travels',
        vehicles: []
      };
    }
  }
}
