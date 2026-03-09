# Hub-Repo Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Set Up Laravel Backend

First, set up and run your Laravel backend API. See `LARAVEL_API.md` for detailed API documentation.

The Laravel backend should be running on `http://localhost:8000`

### 3. Set Up Environment Variables

Create a `.env.local` file in the root directory:

```env
# Laravel API URL
NEXT_PUBLIC_LARAVEL_API_URL="http://localhost:8000/api"
LARAVEL_API_URL="http://localhost:8000/api"
```

Note: Database, AWS S3, and JWT configuration are handled by the Laravel backend.

### 4. Start Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## Laravel Backend Setup

The Laravel backend handles all database operations. Set up MySQL database in Laravel:

### Database Setup Options

### Option 1: Local MySQL
1. Install MySQL on your machine
2. Create a database: `CREATE DATABASE hubrepo;`
3. Update `.env` in Laravel project with database credentials

### Option 2: Cloud Database (Recommended for Production)
- **AWS RDS**: Production-ready MySQL
- **DigitalOcean**: Managed MySQL
- **PlanetScale**: Serverless MySQL
- **Railway**: Easy MySQL hosting

## AWS S3 Setup (Laravel Backend)

1. Create an AWS account
2. Create an S3 bucket
3. Create an IAM user with S3 permissions
4. Add the access key and secret to Laravel `.env`
5. Configure CORS on your S3 bucket:

```json
[
  {
    "AllowedHeaders": ["*"],
    "AllowedMethods": ["GET", "PUT", "POST", "DELETE"],
    "AllowedOrigins": ["http://localhost:3000", "https://yourdomain.com"],
    "ExposeHeaders": []
  }
]
```

## Testing the Application

### 1. Register a New User
- Go to `/register`
- Enter your email
- Check the console for the access code (development mode)
- Complete registration with the access code

### 2. Upload a Project
- Login and go to `/dashboard`
- Click "Upload New Project"
- Fill in project details
- Upload code files and images
- Submit

### 3. Browse Marketplace
- Go to `/marketplace`
- Filter by category
- View project details
- Purchase a project (requires login)

## Production Checklist

- [ ] Set up production database
- [ ] Configure AWS S3 bucket with proper CORS
- [ ] Set up email service (SendGrid, AWS SES) for access codes
- [ ] Integrate payment gateway (Stripe) for purchases and memberships
- [ ] Set secure JWT_SECRET
- [ ] Configure environment variables in hosting platform
- [ ] Run database migrations: `npx prisma migrate deploy`
- [ ] Set up monitoring and error tracking
- [ ] Configure domain and SSL certificate

## Troubleshooting

### Laravel API Connection Error
- Ensure Laravel backend is running on `http://localhost:8000`
- Check `NEXT_PUBLIC_LARAVEL_API_URL` in `.env.local`
- Verify Laravel API is accessible

### Database Connection Error (Laravel)
- Check Laravel `.env` database configuration
- Ensure MySQL is running
- Verify database exists
- Run Laravel migrations: `php artisan migrate`

### S3 Upload Errors
- Verify AWS credentials are correct
- Check S3 bucket CORS configuration
- Ensure IAM user has proper permissions

### Type Errors
- Ensure TypeScript is properly configured
- Check that all imports are correct
- Verify Laravel API responses match expected types

## Next Steps

1. Set up email service for access codes
2. Integrate Stripe for payments
3. Add email notifications
4. Implement admin panel
5. Add analytics and reporting
6. Set up CI/CD pipeline
