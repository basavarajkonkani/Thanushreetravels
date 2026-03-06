import { Controller, Get, Post, Body, Render, Res } from '@nestjs/common';
import { Response } from 'express';
import { ApiService } from '../../services/api.service';

@Controller('booking')
export class BookingController {
  constructor(private readonly apiService: ApiService) {}

  @Get()
  @Render('booking')
  async getBookingPage() {
    try {
      const vehicles = await this.apiService.getVehicles();
      
      return {
        title: 'Book Your Ride - Thanushree Travels',
        vehicles
      };
    } catch (error) {
      console.error('Error loading booking page:', error);
      return {
        title: 'Book Your Ride - Thanushree Travels',
        vehicles: []
      };
    }
  }

  @Post()
  async createBooking(@Body() bookingData: any, @Res() res: Response) {
    try {
      await this.apiService.createBooking(bookingData);
      return res.redirect('/booking?success=true');
    } catch (error) {
      return res.redirect('/booking?error=true');
    }
  }
}
