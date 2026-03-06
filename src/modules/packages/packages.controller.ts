import { Controller, Get, Render } from '@nestjs/common';
import { ApiService } from '../../services/api.service';

@Controller('packages')
export class PackagesController {
  constructor(private readonly apiService: ApiService) {}

  @Get()
  @Render('packages')
  async getPackages() {
    try {
      const packages = await this.apiService.getPackages();
      
      return {
        title: 'Tour Packages - Thanushree Travels',
        packages
      };
    } catch (error) {
      console.error('Error loading packages page:', error);
      return {
        title: 'Tour Packages - Thanushree Travels',
        packages: []
      };
    }
  }
}
