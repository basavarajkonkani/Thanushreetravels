import { Controller, Get, Post, Body, Render, Res } from '@nestjs/common';
import { Response } from 'express';
import { ApiService } from '../../services/api.service';

@Controller('contact')
export class ContactController {
  constructor(private readonly apiService: ApiService) {}

  @Get()
  @Render('contact')
  getContactPage() {
    return {
      title: 'Contact Us - Thanushree Travels'
    };
  }

  @Post()
  async submitContact(@Body() contactData: any, @Res() res: Response) {
    try {
      await this.apiService.submitContact(contactData);
      return res.redirect('/contact?success=true');
    } catch (error) {
      return res.redirect('/contact?error=true');
    }
  }
}
