# Authentication System

A complete authentication system built with Node.js, Express, and MongoDB featuring JWT authentication, refresh tokens, and role-based authorization.

## Features

- ✅ User Registration & Login
- ✅ JWT Authentication with Access & Refresh Tokens
- ✅ Password Hashing with bcrypt
- ✅ Input Validation with Joi
- ✅ Role-based Authorization (User/Admin)
- ✅ Protected API Endpoints
- ✅ Token Refresh Mechanism
- ✅ Logout from Single/All Devices
- ✅ User Management (Admin only)
- ✅ Rate Limiting
- ✅ Security Headers with Helmet

## Tech Stack

- **Backend**: Node.js + Express.js
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcryptjs
- **Validation**: Joi
- **Security**: Helmet, CORS, Rate Limiting

## Installation

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud instance)

### Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd authentication-system
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```
   
   Update the `.env` file with your configuration:
   ```env
   # Server Configuration
   PORT=3000
   NODE_ENV=development

   # Database Configuration
   MONGODB_URI=mongodb://localhost:27017/authentication_system

   # JWT Configuration
   JWT_SECRET=your_super_secret_jwt_key_here_change_in_production
   JWT_REFRESH_SECRET=your_super_secret_refresh_key_here_change_in_production
   JWT_EXPIRE=15m
   JWT_REFRESH_EXPIRE=7d

   # Rate Limiting
   RATE_LIMIT_WINDOW_MS=900000
   RATE_LIMIT_MAX_REQUESTS=100
   ```

4. **Start the server**
   ```bash
   # Development mode with nodemon
   npm run dev
   
   # Production mode
   npm start
   ```

The server will start on `http://localhost:3000`

## API Documentation

### Base URL
```
http://localhost:3000/api
```

### Authentication Endpoints

#### Register User
```http
POST /api/auth/register
```

**Request Body:**
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123",
  "role": "user" // Optional, defaults to "user"
}
```

**Response:**
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "id": "64f1a2b3c4d5e6f7g8h9i0j1",
      "username": "johndoe",
      "email": "john@example.com",
      "role": "user"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### Login User
```http
POST /api/auth/login
```

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "64f1a2b3c4d5e6f7g8h9i0j1",
      "username": "johndoe",
      "email": "john@example.com",
      "role": "user"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### Refresh Token
```http
POST /api/auth/refresh
```

**Request Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Response:**
```json
{
  "success": true,
  "message": "Token refreshed successfully",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### Logout
```http
POST /api/auth/logout
```

**Request Body:**
```json
{
  "refreshToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### Logout from All Devices
```http
POST /api/auth/logout-all
```

**Headers:**
```
Authorization: Bearer <access_token>
```

### User Endpoints

#### Get Current User Profile
```http
GET /api/users/profile
```

**Headers:**
```
Authorization: Bearer <access_token>
```

#### Update Current User Profile
```http
PUT /api/users/profile
```

**Headers:**
```
Authorization: Bearer <access_token>
```

**Request Body:**
```json
{
  "username": "newusername",
  "email": "newemail@example.com"
}
```

#### Get All Users (Admin Only)
```http
GET /api/users?page=1&limit=10&search=john
```

**Headers:**
```
Authorization: Bearer <access_token>
```

#### Get User by ID (Admin Only)
```http
GET /api/users/:id
```

#### Update User Role (Admin Only)
```http
PUT /api/users/:id/role
```

**Request Body:**
```json
{
  "role": "admin"
}
```

#### Activate/Deactivate User (Admin Only)
```http
PUT /api/users/:id/status
```

**Request Body:**
```json
{
  "isActive": false
}
```

#### Delete User (Admin Only)
```http
DELETE /api/users/:id
```

### Protected Endpoints

#### Public Endpoint
```http
GET /api/protected/public
```
No authentication required.

#### User Protected Endpoint
```http
GET /api/protected/user
```
Requires authentication.

#### Admin Only Endpoint
```http
GET /api/protected/admin
```
Requires admin privileges.

#### Dashboard Endpoint
```http
GET /api/protected/dashboard
```
Returns role-based features.

## Error Handling

The API returns consistent error responses:

```json
{
  "success": false,
  "message": "Error description",
  "details": "Additional error details (if applicable)"
}
```

### Common HTTP Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request (Validation Error)
- `401` - Unauthorized (Invalid/Expired Token)
- `403` - Forbidden (Insufficient Permissions)
- `404` - Not Found
- `500` - Internal Server Error

## Security Features

- **Password Hashing**: Uses bcrypt with salt rounds of 12
- **JWT Tokens**: Short-lived access tokens (15 min) + long-lived refresh tokens (7 days)
- **Input Validation**: Comprehensive validation using Joi
- **Rate Limiting**: Prevents brute force attacks
- **Security Headers**: Protection against common web vulnerabilities
- **Role-based Access Control**: Different permissions for users and admins

## Usage Examples

### Using curl

#### Register a new user
```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123"
  }'
```

#### Login
```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "test@example.com",
    "password": "password123"
  }'
```

#### Access protected endpoint
```bash
curl -X GET http://localhost:3000/api/protected/user \
  -H "Authorization: Bearer <your_access_token>"
```

### Using JavaScript (fetch)

```javascript
// Register
const register = async () => {
  const response = await fetch('http://localhost:3000/api/auth/register', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      username: 'testuser',
      email: 'test@example.com',
      password: 'password123'
    })
  });
  
  const data = await response.json();
  console.log(data);
};

// Login and store tokens
const login = async () => {
  const response = await fetch('http://localhost:3000/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      email: 'test@example.com',
      password: 'password123'
    })
  });
  
  const data = await response.json();
  
  if (data.success) {
    localStorage.setItem('accessToken', data.data.accessToken);
    localStorage.setItem('refreshToken', data.data.refreshToken);
  }
  
  return data;
};

// Access protected endpoint
const getProfile = async () => {
  const token = localStorage.getItem('accessToken');
  
  const response = await fetch('http://localhost:3000/api/users/profile', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  
  const data = await response.json();
  console.log(data);
};
```

## Project Structure

```
authentication-system/
├── config/
│   └── database.js          # MongoDB connection
├── middleware/
│   ├── auth.js              # Authentication middleware
│   └── adminAuth.js         # Admin authorization middleware
├── models/
│   └── User.js              # User model with methods
├── routes/
│   ├── auth.js              # Authentication routes
│   ├── users.js             # User management routes
│   └── protected.js         # Protected test routes
├── utils/
│   ├── validators.js        # Input validation schemas
│   └── jwtUtils.js          # JWT utility functions
├── .env.example             # Environment variables template
├── .gitignore               # Git ignore file
├── package.json             # Dependencies and scripts
├── README.md                # This file
└── server.js                # Main server file
```

## Development

### Running Tests
```bash
npm test
```

### Linting
```bash
npm run lint
```

### Environment Variables

Make sure to set the following environment variables in production:

- `JWT_SECRET`: Use a strong, random secret key
- `JWT_REFRESH_SECRET`: Use a different strong secret key
- `MONGODB_URI`: Your MongoDB connection string
- `NODE_ENV`: Set to `production`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the ISC License.
