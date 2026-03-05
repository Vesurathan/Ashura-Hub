# Ashura Hub

A marketplace platform where developers can upload and sell their web and mobile application templates. Developers need membership to upload, and users can browse and purchase templates.

## Features

### Authentication
- Email-based access code registration system
- Secure login/registration flow
- JWT-based session management

### Membership System
- **Free Tier**: Upload up to 3 projects for free
- **Paid Membership**: Monthly/yearly subscription for unlimited uploads
- Automatic membership status tracking

### Project Management
- Upload code files (ZIP/TAR) stored in AWS S3
- Upload multiple template images
- Add project specifications and descriptions
- Support for both Web and Mobile applications
- Category-based filtering

### Commission System
- First 3 projects: Free (no commission)
- After 3 projects: 10% commission on each sale
- Automatic earnings tracking for developers

### Marketplace
- Public marketplace to browse all templates
- Filter by category (Web Apps / Mobile Apps)
- Detailed project view with images and specifications
- Purchase functionality

### Developer Dashboard
- View all uploaded projects
- Track earnings and sales
- Manage project status
- View membership information

## Tech Stack

### Frontend
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + DaisyUI
- **Theme**: Black and Silver

### Backend
- **Framework**: Laravel (separate repository)
- **Database**: MySQL
- **Storage**: AWS S3
- **Authentication**: JWT tokens

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Laravel backend API running (see LARAVEL_API.md)
- MySQL database (handled by Laravel backend)
- AWS account with S3 bucket (for file storage)

### Installation

1. **Clone the repository**
   ```bash
   cd hub-repo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   # Laravel API URL
   NEXT_PUBLIC_LARAVEL_API_URL="http://localhost:8000/api"
   LARAVEL_API_URL="http://localhost:8000/api"
   ```

   Note: Database, AWS S3, and JWT configuration are handled by the Laravel backend.

4. **Start Laravel Backend**
   
   Make sure your Laravel backend is running on `http://localhost:8000`
   See `LARAVEL_API.md` for Laravel setup instructions.

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Project Structure

```
hub-repo/
├── app/
│   ├── (auth)/              # Authentication pages
│   │   ├── login/
│   │   └── register/
│   ├── (public)/             # Public pages
│   │   ├── marketplace/
│   │   └── project/[id]/
│   ├── (protected)/          # Protected pages (require auth)
│   │   ├── dashboard/
│   │   ├── upload/
│   │   └── membership/
│   ├── api/                  # API routes
│   │   ├── auth/
│   │   ├── projects/
│   │   ├── upload/
│   │   ├── membership/
│   │   └── purchase/
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/                   # Reusable UI components
│   ├── auth/
│   ├── dashboard/
│   ├── marketplace/
│   └── upload/
├── lib/                      # Utility functions
│   ├── auth.ts
│   ├── db.ts
│   ├── s3.ts
│   └── utils.ts
├── types/                    # TypeScript types
├── prisma/
│   └── schema.prisma         # Database schema
└── public/                   # Static assets
```

## Architecture

This Next.js frontend communicates with a Laravel backend API. All database operations, authentication, and file uploads are handled by Laravel.

### Database Schema
See `LARAVEL_API.md` for the complete MySQL database schema. The main tables are:
- `users` - User accounts and membership status
- `projects` - Project listings
- `memberships` - Membership subscriptions
- `purchases` - Purchase records with commission tracking

## API Communication

The Next.js app uses API routes that proxy requests to the Laravel backend. All actual API endpoints are documented in `LARAVEL_API.md`.

### Next.js API Routes (Proxies)
These routes forward requests to Laravel:
- `/api/auth/*` - Authentication endpoints
- `/api/projects/*` - Project management
- `/api/upload` - File uploads
- `/api/dashboard` - Dashboard data
- `/api/membership/*` - Membership management
- `/api/purchase` - Purchase processing

### Client-Side API Client
The frontend uses `lib/api-client.ts` for direct API calls to Laravel backend.

## Development Notes

### Laravel Backend
- All business logic, database operations, and file uploads are handled by Laravel
- See `LARAVEL_API.md` for complete API documentation
- The Laravel backend should handle:
  - User authentication and JWT token generation
  - Database operations (MySQL)
  - File uploads to S3
  - Membership validation
  - Commission calculations
  - Payment processing

### Frontend API Client
- Client-side components use `lib/api-client.ts` for API calls
- Server-side API routes use `lib/api.ts` to proxy requests to Laravel
- All authentication tokens are stored in localStorage (client-side)

### Environment Variables
- `NEXT_PUBLIC_LARAVEL_API_URL` - Laravel API URL (accessible in browser)
- `LARAVEL_API_URL` - Laravel API URL (server-side only)

## Production Deployment

1. **Deploy Laravel Backend**
   - Set up MySQL database (AWS RDS, DigitalOcean, etc.)
   - Configure environment variables in Laravel
   - Run migrations: `php artisan migrate`
   - Deploy to server (Laravel Forge, AWS, etc.)

2. **Configure AWS S3** (in Laravel)
   - Create an S3 bucket
   - Set up CORS configuration
   - Configure IAM user with appropriate permissions
   - Add credentials to Laravel `.env`

3. **Set up email service** (in Laravel)
   - AWS SES, SendGrid, or similar
   - Configure in Laravel for access codes

4. **Integrate payment gateway** (in Laravel)
   - Stripe recommended
   - Implement in Laravel controllers

5. **Deploy Next.js Frontend**
   - Vercel (recommended for Next.js)
   - Set `NEXT_PUBLIC_LARAVEL_API_URL` to production Laravel API URL
   - Or any Node.js hosting platform

6. **Configure CORS in Laravel**
   - Allow requests from your Next.js frontend domain

## License

This project is private and proprietary.

## Support

For issues and questions, please contact the development team.
