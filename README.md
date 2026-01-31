
# FITZDO E-Commerce Backend

## Overview
The backend of the FITZDO E-Commerce Platform is built with Node.js and Express, providing a RESTful API for user authentication and product management.

## Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Project Structure](#project-structure)
- [Database Schema](#database-schema)
- [Security](#security)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)

## Features
- JWT-based authentication
- RESTful API endpoints
- MongoDB integration
- Product management
- Search and filter functionality
- Pagination support
- Input validation
- Error handling

## Tech Stack
- Node.js 16.x+
- Express.js 4.x
- MongoDB/Mongoose
- JWT (JSON Web Tokens)
- Bcrypt (Password hashing)
- Joi (Validation)
- CORS

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB (local installation or MongoDB Atlas)

1. Clone the repository:
```bash
git clone <repository-url>
cd fitzdo-backend
```

2. Install dependencies:
```bash
npm install
```

## Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/fitzdo_ecommerce
JWT_SECRET=your_jwt_secret_key_here
NODE_ENV=development
```

- `PORT`: Port number for the server (default: 5000)
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT token generation
- `NODE_ENV`: Environment mode ('development' or 'production')

## Running the Application

### Development Mode
```bash
npm run dev
```
Requires `nodemon` for auto-restart on file changes.

### Production Mode
```bash
npm start
```

## API Documentation

### Authentication Routes

#### POST `/api/auth/register`
Register a new user
- Request Body: `{ "email": "user@example.com", "password": "password123" }`
- Response: `{ "message": "User registered successfully", "user": {...} }`

#### POST `/api/auth/login`
Login user and return JWT token
- Request Body: `{ "email": "user@example.com", "password": "password123" }`
- Response: `{ "message": "Login successful", "token": "jwt_token", "user": {...} }`

### Product Routes

#### GET `/api/products`
Get all products with pagination and search
- Query Parameters: `page`, `limit`, `search`, `category`, `sort`
- Response: `{ "products": [...], "totalPages": 1, "currentPage": 1, "totalProducts": 10 }`

#### GET `/api/products/:id`
Get single product by ID
- Response: `{ "name": "...", "price": 19999, ... }`

## Project Structure
```
fitzdo-backend/
├── package.json
├── server.js
├── config/
│   └── database.js
├── models/
│   ├── User.js
│   └── Product.js
├── routes/
│   ├── auth.js
│   └── products.js
├── middleware/
│   └── auth.js
└── utils/
    └── jwt.js
```

## Database Schema

### User Model
- `_id` (ObjectId)
- `email` (String, required, unique)
- `password` (String, required)
- `createdAt` (Date)
- `updatedAt` (Date)

### Product Model
- `_id` (ObjectId)
- `name` (String, required)
- `brand` (String, required)
- `description` (String, required)
- `price` (Number, required)
- `mrp` (Number, required)
- `rating` (Number)
- `reviewCount` (Number)
- `images` (Array of Strings, required)
- `specs` (Array of Objects)
- `whatInBox` (Array of Strings)
- `sizes` (Array of Strings)
- `colors` (Array of Objects)
- `category` (String)
- `stock` (Number)
- `createdAt` (Date)
- `updatedAt` (Date)

## Security
- Passwords are hashed using bcrypt
- Authentication is handled via JWT tokens
- Input validation using Joi
- CORS configured to allow specific origins
- Protected routes using authentication middleware

## Postman Collection - https://lunar-rocket-899286.postman.co/workspace/Openturf~e0d12189-368c-4563-8f80-2995af75a4a4/collection/19190585-38d87041-cfbc-47fa-8c94-17b89ecee9a8?action=share&creator=19190585&active-environment=19190585-23523df3-9464-4f33-b0e1-0b2928791836

## Deployment
### Render
1. Create a Render account
2. Connect your GitHub repository
3. Create a new Web Service
4. Set environment variables in Render dashboard
5. Deploy

### Heroku
1. Create a Heroku account
2. Install Heroku CLI
3. Login: `heroku login`
4. Create app: `heroku create <app-name>`
5. Set config vars: `heroku config:set MONGODB_URI=... JWT_SECRET=...`
6. Deploy: `git push heroku main`

## Troubleshooting

### Common Issues
1. **MongoDB Connection Error**
   - Ensure MongoDB is running locally or cloud instance is accessible
   - Check connection string in environment variables
   - Verify network access to MongoDB server

2. **Port Already in Use**
   - Change PORT in .env file
   - Kill processes using the port: `lsof -ti:5000 | xargs kill -9`

3. **JWT Secret Not Working**
   - Ensure JWT_SECRET is set correctly in environment variables
   - Verify secret is long enough and complex
