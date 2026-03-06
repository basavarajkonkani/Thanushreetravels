import { Controller, Get, Render } from '@nestjs/common';
import { ApiService } from '../../services/api.service';

@Controller()
export class HomeController {
  constructor(private readonly apiService: ApiService) {}

  @Get()
  @Render('home')
  async getHome() {
    try {
      const vehicles = await this.apiService.getVehicles();
      const packages = await this.apiService.getPackages();
      
      return {
        title: 'Thanushree Travels - Your Trusted Travel Partner',
        vehicles: vehicles.slice(0, 6),
        packages: packages.slice(0, 4)
      };
    } catch (error) {
      console.error('Error loading home page:', error);
      return {
        title: 'Thanushree Travels - Your Trusted Travel Partner',
        vehicles: [],
        packages: []
      };
    }
  }
}
