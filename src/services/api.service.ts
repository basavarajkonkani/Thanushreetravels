import { Injectable } from '@nestjs/common';
import axios, { AxiosInstance } from 'axios';

@Injectable()
export class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: process.env.API_BASE_URL || 'https://api.bitlasoft.com',
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

  async getVehicles() {
    try {
      const response = await this.api.get('/vehicles');
      return response.data;
    } catch (error) {
      console.error('Error fetching vehicles:', error);
      return [];
    }
  }

  async getPackages() {
    try {
      const response = await this.api.get('/packages');
      return response.data;
    } catch (error) {
      console.error('Error fetching packages:', error);
      return [];
    }
  }

  async createBooking(bookingData: any) {
    try {
      const response = await this.api.post('/bookings', bookingData);
      return response.data;
    } catch (error) {
      console.error('Error creating booking:', error);
      throw error;
    }
  }

  async submitContact(contactData: any) {
    try {
      const response = await this.api.post('/contact', contactData);
      return response.data;
    } catch (error) {
      console.error('Error submitting contact:', error);
      throw error;
    }
  }
}
