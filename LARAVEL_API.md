# Laravel Backend API Documentation

This document describes the Laravel API endpoints that the Next.js frontend expects.

## Base URL
```
http://localhost:8000/api
```
Or configure via `LARAVEL_API_URL` environment variable.

## Authentication

All protected endpoints require a Bearer token in the Authorization header:
```
Authorization: Bearer {token}
```

## API Endpoints

### Authentication

#### Request Access Code
```
POST /api/auth/access-code
```

**Request Body:**
```json
{
  "email": "user@example.com"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Access code sent to your email",
  "data": {
    "accessCode": "ABC123XY" // Only in development
  }
}
```

#### Register
```
POST /api/auth/register
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "name": "John Doe",
  "password": "password123",
  "accessCode": "ABC123XY"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Registration successful",
  "data": {
    "token": "jwt_token_here",
    "user": {
      "id": "1",
      "email": "user@example.com",
      "name": "John Doe"
    }
  }
}
```

#### Login
```
POST /api/auth/login
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "token": "jwt_token_here",
    "user": {
      "id": "1",
      "email": "user@example.com",
      "name": "John Doe",
      "membershipStatus": "FREE"
    }
  }
}
```

### Projects

#### Get All Projects
```
GET /api/projects?category=WEB_APP
```

**Query Parameters:**
- `category` (optional): `WEB_APP` or `MOBILE_APP`

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "1",
      "title": "E-commerce Template",
      "description": "A modern e-commerce template",
      "category": "WEB_APP",
      "price": 49.99,
      "imagesUrls": ["https://..."],
      "codeFilesUrl": "https://...",
      "specifications": {},
      "isActive": true,
      "developer": {
        "id": "1",
        "name": "John Doe",
        "email": "john@example.com"
      },
      "createdAt": "2024-01-01T00:00:00Z"
    }
  ]
}
```

#### Get Single Project
```
GET /api/projects/{id}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "1",
    "title": "E-commerce Template",
    "description": "A modern e-commerce template",
    "category": "WEB_APP",
    "price": 49.99,
    "imagesUrls": ["https://..."],
    "codeFilesUrl": "https://...",
    "specifications": {},
    "developer": {
      "id": "1",
      "name": "John Doe",
      "email": "john@example.com"
    }
  }
}
```

#### Create Project
```
POST /api/projects
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "title": "My Project",
  "description": "Project description",
  "category": "WEB_APP",
  "price": 29.99,
  "specifications": {
    "framework": "React",
    "language": "TypeScript"
  },
  "codeFilesUrl": "https://s3.../code.zip",
  "imagesUrls": ["https://s3.../image1.jpg"]
}
```

**Response:**
```json
{
  "success": true,
  "message": "Project created successfully",
  "data": {
    "id": "1",
    "title": "My Project",
    ...
  }
}
```

### File Upload

#### Upload File
```
POST /api/upload
Authorization: Bearer {token}
Content-Type: multipart/form-data
```

**Form Data:**
- `file`: The file to upload
- `type`: `code` or `image`

**Response:**
```json
{
  "success": true,
  "data": {
    "url": "https://s3.amazonaws.com/bucket/path/to/file",
    "key": "code/user123/timestamp-filename.zip"
  }
}
```

### Dashboard

#### Get Dashboard Data
```
GET /api/dashboard
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "projects": [
      {
        "id": "1",
        "title": "My Project",
        "category": "WEB_APP",
        "price": 29.99,
        "isActive": true,
        "createdAt": "2024-01-01T00:00:00Z"
      }
    ],
    "projectCount": 1,
    "totalEarnings": 100.50,
    "membershipStatus": "FREE"
  }
}
```

### Membership

#### Get Membership Plans
```
GET /api/membership/plans
Authorization: Bearer {token}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "plans": [
      {
        "id": "monthly",
        "name": "Monthly Membership",
        "price": 29.99,
        "duration": 30,
        "description": "Unlimited project uploads for one month"
      },
      {
        "id": "yearly",
        "name": "Yearly Membership",
        "price": 299.99,
        "duration": 365,
        "description": "Unlimited project uploads for one year (Save 17%)"
      }
    ],
    "currentStatus": "FREE"
  }
}
```

#### Subscribe to Membership
```
POST /api/membership/subscribe
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "planId": "monthly"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Membership activated",
  "data": {
    "id": "1",
    "endDate": "2024-02-01T00:00:00Z"
  }
}
```

### Purchase

#### Purchase Project
```
POST /api/purchase
Authorization: Bearer {token}
```

**Request Body:**
```json
{
  "projectId": "1"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Purchase successful",
  "data": {
    "id": "1",
    "downloadUrl": "https://s3.../code.zip"
  }
}
```

## Database Schema (MySQL)

### users
```sql
- id (bigint, primary key)
- email (string, unique)
- password (string, hashed)
- name (string, nullable)
- access_code (string, nullable, unique)
- access_code_expiry (datetime, nullable)
- membership_status (enum: FREE, PAID, EXPIRED)
- membership_expiry (datetime, nullable)
- created_at (timestamp)
- updated_at (timestamp)
```

### projects
```sql
- id (bigint, primary key)
- title (string)
- description (text)
- category (enum: WEB_APP, MOBILE_APP)
- price (decimal)
- code_files_url (string, nullable)
- images_urls (json) -- Array of URLs
- specifications (json, nullable)
- is_active (boolean, default: true)
- developer_id (bigint, foreign key -> users.id)
- created_at (timestamp)
- updated_at (timestamp)
```

### memberships
```sql
- id (bigint, primary key)
- user_id (bigint, foreign key -> users.id)
- plan_type (string) -- 'monthly', 'yearly'
- start_date (date)
- end_date (date)
- payment_id (string, nullable)
- status (string, default: 'active')
- created_at (timestamp)
- updated_at (timestamp)
```

### purchases
```sql
- id (bigint, primary key)
- project_id (bigint, foreign key -> projects.id)
- buyer_id (bigint, foreign key -> users.id)
- amount (decimal)
- commission (decimal, default: 0)
- status (enum: PENDING, COMPLETED, FAILED)
- created_at (timestamp)
- updated_at (timestamp)
```

## Business Logic

### Membership System
- Free tier: Users can upload up to 3 projects
- Paid membership: Unlimited uploads
- Check membership status before allowing uploads

### Commission System
- First 3 projects: No commission (0%)
- After 3 projects: 10% commission on each sale
- Commission is calculated when a purchase is made

### Upload Validation
- Check if user has active paid membership OR
- Check if user has uploaded less than 3 projects
- Return appropriate error if limit reached

## Error Responses

All endpoints return errors in this format:
```json
{
  "success": false,
  "error": "Error message here",
  "message": "Error message here" // Alternative field name
}
```

Common HTTP status codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Server Error

## CORS Configuration

Laravel should allow requests from the Next.js frontend:
```php
// config/cors.php
'allowed_origins' => [
    'http://localhost:3000',
    'https://yourdomain.com'
],
```

## Notes

1. JWT tokens should be validated on the Laravel backend
2. File uploads should be stored in AWS S3 (or similar)
3. Access codes should be sent via email in production
4. Payment integration (Stripe) should be implemented for purchases and memberships
5. All monetary values should be stored as decimals with 2 decimal places
