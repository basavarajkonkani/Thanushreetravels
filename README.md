# Thanushree Travels - Frontend

A modern, responsive travel and taxi booking website built with NestJS, TypeScript, and TailwindCSS.

## Features

- 🚗 Vehicle fleet showcase with detailed information
- 📦 Tour packages with popular destinations
- 📝 Easy booking system with form validation
- 📱 Fully responsive mobile-first design
- 🎨 Clean and modern UI with TailwindCSS
- 🔌 API-ready architecture for Bitlasoft integration
- ⚡ Server-side rendering with Handlebars
- 🎯 SEO-friendly structure

## Tech Stack

- **Framework**: NestJS
- **Language**: TypeScript
- **View Engine**: Handlebars (HBS)
- **Styling**: TailwindCSS
- **Icons**: Font Awesome
- **HTTP Client**: Axios

## Project Structure

```
src/
├── modules/
│   ├── home/          # Home page module
│   ├── about/         # About us page
│   ├── services/      # Services page
│   ├── vehicles/      # Vehicle fleet page
│   ├── packages/      # Tour packages page
│   ├── booking/       # Booking page
│   └── contact/       # Contact page
├── views/
│   ├── layout.hbs     # Main layout template
│   ├── partials/      # Reusable components
│   │   ├── header.hbs
│   │   └── footer.hbs
│   └── *.hbs          # Page templates
├── services/
│   └── api.service.ts # API integration service
└── main.ts            # Application entry point

public/
├── css/
│   └── style.css      # Custom styles
├── js/
│   └── main.js        # Client-side JavaScript
└── images/            # Static images
```

## Installation

1. Install dependencies:
```bash
npm install
```

2. Create environment file:
```bash
cp .env.example .env
```

3. Update the `.env` file with your API configuration:
```
API_BASE_URL=https://api.bitlasoft.com
PORT=3000
```

## Development

Run the development server:
```bash
npm run start:dev
```

The application will be available at `http://localhost:3000`

## Build

Build for production:
```bash
npm run build
```

## Production

Run in production mode:
```bash
npm run start:prod
```

## Pages

### Home Page (`/`)
- Hero banner with call-to-action
- Quick booking form
- Services overview
- Popular destinations
- Vehicle categories showcase
- Customer testimonials
- Why choose us section

### About Us (`/about`)
- Company information
- Mission & vision
- Why choose Thanushree Travels
- Team values

### Services (`/services`)
- Airport transfers
- One-way taxi
- Round trip taxi
- Tour packages
- Additional services

### Vehicle Fleet (`/vehicles`)
- Complete vehicle listing
- Vehicle specifications
- Pricing information
- Booking options

### Tour Packages (`/packages`)
- Package cards with destinations
- Duration and pricing
- Package highlights
- Booking options

### Booking Page (`/booking`)
- Comprehensive booking form
- Vehicle selection
- Date and time picker
- Contact information
- Special requirements

### Contact Page (`/contact`)
- Contact form
- Location map
- Contact information
- FAQ section

## API Integration

The application is designed to integrate with Bitlasoft APIs. The `ApiService` class in `src/services/api.service.ts` handles all API calls:

### Available Methods:

- `getVehicles()` - Fetch vehicle list
- `getPackages()` - Fetch tour packages
- `createBooking(bookingData)` - Submit booking request
- `submitContact(contactData)` - Submit contact form

### API Endpoints (to be provided by Bitlasoft):

- `GET /vehicles` - Get vehicle list
- `GET /packages` - Get tour packages
- `POST /bookings` - Create new booking
- `POST /contact` - Submit contact form

## Customization

### Colors
Update the color scheme in `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#1e40af',
      secondary: '#3b82f6',
      accent: '#60a5fa'
    }
  }
}
```

### Content
- Update company information in footer partial
- Modify contact details in contact page
- Add/remove services as needed
- Update vehicle and package data

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Performance

- Lazy loading for images
- Optimized assets
- Server-side rendering
- Minimal JavaScript
- CDN for external libraries

## SEO

- Semantic HTML structure
- Meta tags for all pages
- Descriptive page titles
- Alt text for images
- Clean URL structure

## License

Copyright © 2026 Thanushree Travels. All rights reserved.

## Support

For support, email info@thanushreetravels.com or call +91 1234567890
