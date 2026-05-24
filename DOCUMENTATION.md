# 🔧 Civico Backend - Complaint Management System API
## Backend Documentation

**Version**: 1.0.0  
**Author**: Om Patalbansi  
**Tech Stack**: Node.js, Express 5.2, MongoDB with Mongoose 9.2, JWT

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Project Structure](#project-structure)
4. [Installation & Setup](#installation--setup)
5. [Configuration](#configuration)
6. [Running the Server](#running-the-server)
7. [API Endpoints](#api-endpoints)
8. [Database Models](#database-models)
9. [Authentication](#authentication)
10. [Middleware](#middleware)
11. [Error Handling](#error-handling)
12. [Security](#security)
13. [Deployment](#deployment)
14. [Troubleshooting](#troubleshooting)

---

## 🎯 Project Overview

**Civico Backend** is a robust REST API server built with Node.js and Express. It handles:
- Complaint registration and management
- Admin authentication and authorization
- Real-time complaint status updates
- User data persistence with MongoDB
- File upload handling
- Rate limiting and CORS security

### Key Objectives
- ✅ Provide secure REST API for complaint management
- ✅ Handle user authentication with JWT tokens
- ✅ Store and retrieve complaint data from MongoDB
- ✅ Support file uploads for complaint documents
- ✅ Implement rate limiting and security headers
- ✅ Enable real-time status updates

---

## ✨ Features

### Complaint Management
- 📝 Register new complaints with multi-field support
- 📊 Retrieve all complaints with sorting
- 🔍 Get specific complaint by ID
- ✏️ Update complaint status
- 🗑️ Delete complaints
- 📁 File upload capability

### Admin Features
- 🔐 Secure login with credentials
- 🎫 JWT-based authentication
- 🔄 Token refresh mechanism
- 👤 User session management

### Security Features
- 🛡️ CORS configuration
- ⏱️ Rate limiting (100 requests per 15 min)
- 🍪 Cookie-based session
- 📝 Content Security Policy headers
- 🔐 Password hashing with bcrypt
- 🔒 JWT token expiration

---

## 📁 Project Structure

```
civico_backend/
├── src/
│   ├── connection/
│   │   └── db.connect.js           # MongoDB connection
│   ├── controller/
│   │   ├── complaint.controller.js # Complaint CRUD logic
│   │   └── user.controllers.js     # Admin authentication logic
│   ├── middleware/
│   │   ├── csp.middleware.js       # Content Security Policy
│   │   ├── login.middleware.js     # JWT verification
│   │   └── upload.middleware.js    # File upload handling
│   ├── models/
│   │   ├── complaint.model.js      # Complaint schema
│   │   └── user.model.js           # User/Admin schema
│   ├── routes/
│   │   └── complaint.route.js      # API route definitions
│   └── server.js                   # Express server setup
├── uploads/                        # Uploaded files storage
├── .env                            # Environment variables
├── .env.example                    # Example env file
├── .gitignore                      # Git ignore file
├── package.json                    # Dependencies and scripts
├── package-lock.json               # Locked versions
└── DOCUMENTATION.md                # This file
```

---

## 🚀 Installation & Setup

### Prerequisites
- Node.js v16+
- npm v8+
- MongoDB v4.4+ (Local or Atlas)
- Git

### Step 1: Clone the Repository
```bash
git clone https://github.com/ompatalbansi/civico_backend.git
cd civico_backend
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Create Environment File
```bash
cp .env.example .env
```

### Step 4: Configure Environment Variables
See [Configuration](#configuration) section

---

## ⚙️ Configuration

### Environment Variables (.env)

```env
# Server Configuration
PORT=5000                                    # Server port
NODE_ENV=development                        # Environment (development/production)

# Database
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/civico
                                           # MongoDB connection string

# API Configuration
API_KEY=your_secure_api_key                # Frontend API key
FRONTEND_URL=http://localhost:5173         # Frontend URL (CORS)

# JWT Secrets
ACCESSTOKENSECRET=your_access_token_secret # Access token secret
REFRESHTOKENSECRET=your_refresh_token_secret
                                           # Refresh token secret

# File Upload
MAX_FILE_SIZE=10485760                     # Max file size (10MB)
UPLOAD_PATH=./uploads                      # Upload directory
```

### MongoDB Connection
```javascript
// Local MongoDB
MONGODB_URI=mongodb://localhost:27017/civico

// MongoDB Atlas Cloud
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/civico?retryWrites=true&w=majority
```

### Generating Secrets
```bash
# Generate a random secret
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

## 🏃 Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```
Server runs on `http://localhost:5000`

### Production Mode
```bash
npm start
```
Or set `NODE_ENV=production` and use process manager like PM2:
```bash
pm2 start src/server.js
```

### Check Server Status
```bash
curl http://localhost:5000/om
```

---

## 📡 API Endpoints

### Base URL
```
http://localhost:5000/{API_KEY}/v1
```

### Authentication Endpoints

#### Admin Login
```http
POST /{API_KEY}/v1/loginadmin
Content-Type: application/json

{
  "userName": "admin",
  "password": "password123"
}
```

**Response** (200 OK):
```json
{
  "message": "Login successful"
}
```

**Cookies Set**:
- `accessToken` - JWT token (2 days expiry)
- `refreshToken` - Refresh token (1 hour expiry)

**Errors**:
- 400: Invalid username
- 400: Invalid password
- 500: Internal server error

---

#### Check Authentication
```http
GET /{API_KEY}/v1/login/auth
Cookie: accessToken=...; refreshToken=...
```

**Response** (200 OK):
```json
{
  "msg": "authorized",
  "status": 200
}
```

**Behavior**:
- If accessToken valid → Return 200
- If accessToken expired but refreshToken valid → Generate new accessToken, return 200
- If both expired → Return 401

---

### Complaint Endpoints

#### Register Complaint
```http
POST /{API_KEY}/v1/complaints/register
Content-Type: multipart/form-data

fullName: "John Doe"
email: "john@example.com"
phone: "+91 9876543210"
address: "123 Main Street, City"
category: "garbage" | "potholes" | "streetlight" | "waterleakage" | "other"
subject: "Pothole on main street"
description: "Large pothole causing traffic issues"
priority: "low" | "medium" | "high" | "urgent"
status: "Pending"
file: (optional) image or document
```

**Response** (201 Created):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "+91 9876543210",
  "address": "123 Main Street, City",
  "category": "potholes",
  "subject": "Pothole on main street",
  "description": "Large pothole causing traffic issues",
  "priority": "high",
  "status": "Pending",
  "fileName": null,
  "createdAt": "2024-05-24T12:30:00Z",
  "updatedAt": "2024-05-24T12:30:00Z"
}
```

**Validation**:
- All fields required (except file)
- Email must be unique
- Priority must be one of: low, medium, high, urgent
- Category must be valid

---

#### Get All Complaints
```http
GET /{API_KEY}/v1/all
```

**Response** (200 OK):
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "fullName": "John Doe",
    "email": "john@example.com",
    "subject": "Pothole on main street",
    "status": "Pending",
    "priority": "high",
    "createdAt": "2024-05-24T12:30:00Z",
    "updatedAt": "2024-05-24T12:30:00Z"
  },
  ...
]
```

**Features**:
- Sorted by `createdAt` in descending order (newest first)
- Returns all complaints

---

#### Get Complaint by ID
```http
GET /{API_KEY}/v1/{complaint_id}
```

**Response** (200 OK):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "+91 9876543210",
  "address": "123 Main Street, City",
  "category": "potholes",
  "subject": "Pothole on main street",
  "description": "Large pothole causing traffic issues",
  "priority": "high",
  "status": "Pending",
  "fileName": null,
  "createdAt": "2024-05-24T12:30:00Z",
  "updatedAt": "2024-05-24T12:30:00Z"
}
```

**Errors**:
- 404: Complaint not found
- 500: Invalid complaint ID format

---

#### Update Complaint Status
```http
PATCH /{API_KEY}/v1/{complaint_id}/status
Authorization: Bearer <accessToken>
Content-Type: application/json

{
  "status": "In Progress" | "Resolved"
}
```

**Response** (200 OK):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "fullName": "John Doe",
  "status": "In Progress",
  "updatedAt": "2024-05-24T14:45:00Z",
  ...
}
```

**Requires**:
- Valid JWT token in cookies
- Admin authentication

**Errors**:
- 401: Unauthorized (no valid token)
- 404: Complaint not found
- 500: Server error

---

#### Delete Complaint
```http
DELETE /{API_KEY}/v1/{complaint_id}
```

**Response** (200 OK):
```json
{
  "deletedCount": 1,
  "ok": 1
}
```

**Errors**:
- 404: Complaint not found
- 500: Server error

---

## 💾 Database Models

### Complaint Model

**Collection**: `complaints`

```javascript
{
  fullName: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  phone: {
    type: String,
    required: true
  },
  address: {
    type: String,
    required: true
  },
  subject: {
    type: String,
    required: true
  },
  priority: {
    type: String,
    required: true
    // Values: "low", "medium", "high", "urgent"
  },
  description: {
    type: String,
    required: true
  },
  status: {
    type: String,
    required: true
    // Values: "Pending", "In Progress", "Resolved"
  },
  category: {
    type: String,
    required: true
    // Values: "garbage", "potholes", "streetlight", "waterleakage", "other"
  },
  fileName: {
    type: String
    // File name if uploaded
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}
```

**Indexes**:
- `email` - Unique index
- `createdAt` - For sorting

---

### User Model

**Collection**: `users`

```javascript
{
  userName: {
    type: String,
    required: true
  },
  password: {
    type: String,
    required: true
  }
}
```

**Methods**:
- `check_password(pass)` - Verify password match
- `generateAccessToken()` - Create JWT access token
- `genrateRefreshToken()` - Create JWT refresh token

---

## 🔐 Authentication

### JWT Token Flow

```
1. Admin submits credentials
   ↓
2. Backend validates and generates tokens
   ↓
3. Access Token (2 days) + Refresh Token (1 hour) sent as httpOnly cookies
   ↓
4. Frontend includes cookies in requests automatically
   ↓
5. Backend verifies token on protected routes
   ↓
6. If access token expired, refresh token generates new one
```

### Token Secrets

**Access Token**:
- Expiry: 2 days
- Used for: Authenticating requests
- Secret: `ACCESSTOKENSECRET`

**Refresh Token**:
- Expiry: 1 hour
- Used for: Generating new access token
- Secret: `REFRESHTOKENSECRET`

### Protected Routes

Routes requiring authentication:
```
PATCH /{API_KEY}/v1/{complaint_id}/status
```

Protection implemented via `isLoginwithToken` middleware

---

## 🔧 Middleware

### CORS Middleware
```javascript
cors({
  "origin": process.env.FRONTEND_URL,
  "methods": "GET,HEAD,PUT,PATCH,POST,DELETE",
  "preflightContinue": false,
  "optionsSuccessStatus": 200,
  "credentials": true
})
```

### Rate Limiter
```javascript
// 100 requests per 15 minutes per IP
windowMs: 15 * 60 * 1000
max: 100
```

### CSP Middleware
Implemented via `csp.middleware.js` for security headers

### Upload Middleware
```javascript
multer.single('file')
```
- Handles single file uploads
- File stored in `./uploads` directory

### Login Middleware
```javascript
isLoginwithToken
```
- Verifies JWT tokens from cookies
- Protects admin endpoints

---

## ⚠️ Error Handling

### Response Format
```json
{
  "message": "Error description",
  "cause": "Specific cause (optional)",
  "status": 500
}
```

### Common Status Codes

| Code | Meaning | Cause |
|------|---------|-------|
| 200 | OK | Request successful |
| 201 | Created | Resource created |
| 400 | Bad Request | Invalid input |
| 401 | Unauthorized | No/invalid token |
| 404 | Not Found | Resource not found |
| 500 | Server Error | Internal error |

### Error Handling Examples

```javascript
// Complaint not found
{
  "message": "Complaint not found",
  "status": 404
}

// Invalid credentials
{
  "message": "Invalid username",
  "status": 400
}

// Database error
{
  "message": "E11000 duplicate key error",
  "cause": "data not save to db",
  "status": 500
}
```

---

## 🛡️ Security

### Implemented Security Measures

✅ **CORS Configuration** - Only frontend URL allowed
✅ **Rate Limiting** - Prevents brute force attacks
✅ **JWT Authentication** - Secure token-based auth
✅ **httpOnly Cookies** - CSRF protection
✅ **Secure Flag** - HTTPS-only in production
✅ **SameSite Policy** - Cross-site request protection
✅ **Content Security Policy** - Header injection protection

### Security Best Practices

1. **Environment Variables**
   - Never commit `.env`
   - Use strong secrets
   - Rotate secrets regularly

2. **Password Security**
   - Use bcrypt for hashing (commented in user.model.js)
   - Implement password minimum requirements
   - Add rate limiting on login

3. **Token Security**
   - Set secure flag on cookies in production
   - Use HTTPS
   - Implement token expiration
   - Support token refresh

4. **Input Validation**
   - Validate all inputs server-side
   - Sanitize email fields
   - Check file types and sizes

5. **Database Security**
   - Use MongoDB Atlas with IP whitelist
   - Enable database authentication
   - Create separate database user
   - Use connection string parameters

### Recommended Production Security

```env
# Production .env
NODE_ENV=production
HTTPS=true
SECURE_COOKIES=true
CORS_ORIGIN=https://civico.domain.com

# Implement:
- SSL/TLS certificates
- MongoDB Atlas IP Whitelist
- Helmet.js for headers
- Rate limiting increase
- Request logging
- Error monitoring (Sentry)
```

---

## 🚀 Deployment

### Deploy to Heroku

```bash
# Install Heroku CLI
# Login to Heroku
heroku login

# Create app
heroku create civico-backend

# Set environment variables
heroku config:set MONGODB_URI=...
heroku config:set API_KEY=...

# Deploy
git push heroku main
```

### Deploy to AWS

1. Set up EC2 instance
2. Install Node.js
3. Clone repository
4. Install dependencies
5. Configure .env
6. Use PM2 for process management
7. Set up reverse proxy with Nginx

### Deploy to DigitalOcean

1. Create Droplet (Ubuntu 20.04)
2. SSH into server
3. Install Node.js and npm
4. Clone repo
5. Setup with PM2
6. Configure Nginx
7. Set up SSL with Let's Encrypt

### Environment Setup

```bash
# Production deployment checklist
NODE_ENV=production ✓
MONGODB_URI=production_db ✓
API_KEY=strong_secret ✓
ACCESSTOKENSECRET=random_secret ✓
REFRESHTOKENSECRET=random_secret ✓
FRONTEND_URL=production_domain ✓
Firewall configured ✓
SSL certificate ✓
```

---

## 📊 Database Maintenance

### MongoDB Backup
```bash
# Backup database
mongodump --uri "mongodb://..." --out ./backup

# Restore database
mongorestore --uri "mongodb://..." ./backup
```

### Database Queries

```javascript
// Get complaints by status
db.complaints.find({ status: "Pending" })

// Get complaints by date range
db.complaints.find({ 
  createdAt: { $gte: new Date("2024-01-01") }
})

// Get high priority complaints
db.complaints.find({ priority: "urgent" })

// Count complaints
db.complaints.countDocuments()
```

---

## 📦 Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| express | 5.2.1 | Web framework |
| mongoose | 9.2.1 | MongoDB ODM |
| bcrypt | 6.0.0 | Password hashing |
| jsonwebtoken | 9.0.3 | JWT tokens |
| cors | 2.8.6 | CORS handling |
| multer | 2.1.1 | File uploads |
| cookie-parser | 1.4.7 | Cookie parsing |
| express-rate-limit | 8.5.0 | Rate limiting |
| dotenv | 17.3.1 | Environment variables |
| nodemon | 3.1.13 | Auto-reload (dev) |

---

## 🐛 Troubleshooting

### MongoDB Connection Issues
**Problem**: `MongoServerError: connect ECONNREFUSED`
**Solution**:
```bash
# Check if MongoDB is running
mongod

# Or use MongoDB Atlas
# Update MONGODB_URI in .env
```

### CORS Errors
**Problem**: `Access to XMLHttpRequest blocked by CORS`
**Solution**:
```env
# Update FRONTEND_URL to match frontend domain
FRONTEND_URL=http://localhost:5173
```

### JWT Token Expired
**Problem**: `Invalid token` error
**Solution**:
- Check token expiry time in code
- Implement refresh token logic
- Clear cookies and re-login

### File Upload Not Working
**Problem**: Files not saving
**Solution**:
```bash
# Check uploads directory exists
mkdir -p uploads

# Check file permissions
chmod 755 uploads

# Check MAX_FILE_SIZE in .env
```

### Database Errors
**Problem**: `E11000 duplicate key error`
**Solution**:
```bash
# Check for duplicate email in database
db.complaints.findOne({ email: "duplicate@example.com" })

# Delete duplicate entry
db.complaints.deleteOne({ email: "duplicate@example.com" })
```

### Server Not Starting
**Problem**: `Error: listen EADDRINUSE :::5000`
**Solution**:
```bash
# Check port is available
lsof -i :5000

# Kill process on port
kill -9 <PID>

# Or change port in .env
PORT=5001
```

---

## 📈 Monitoring & Logging

### Add Logging
```javascript
// Use Morgan for request logging
import morgan from 'morgan';
app.use(morgan('combined'));
```

### Monitor Database
```javascript
// Add database connection monitoring
mongoose.connection.on('connected', () => {
  console.log('MongoDB connected');
});

mongoose.connection.on('error', (err) => {
  console.error('MongoDB error:', err);
});
```

---

## 🔄 API Testing

### Using cURL

```bash
# Register complaint
curl -X POST http://localhost:5000/API_KEY/v1/complaints/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "John Doe",
    "email": "john@example.com",
    "phone": "+91 9876543210",
    "address": "123 Main St",
    "category": "potholes",
    "subject": "Pothole",
    "description": "Large pothole",
    "priority": "high",
    "status": "Pending"
  }'

# Get all complaints
curl http://localhost:5000/API_KEY/v1/all

# Get complaint by ID
curl http://localhost:5000/API_KEY/v1/{complaint_id}

# Login
curl -X POST http://localhost:5000/API_KEY/v1/loginadmin \
  -H "Content-Type: application/json" \
  -d '{"userName": "admin", "password": "password"}'
```

### Using Postman

1. Create collection "Civico API"
2. Set base URL variable: `{{base_url}}/{{api_key}}/v1`
3. Create requests for each endpoint
4. Test with different payloads

---

## 📄 License

ISC License - See LICENSE file

---

## 👤 Author

**Om Patalbansi**
- GitHub: [@ompatalbansi](https://github.com/ompatalbansi)
- LinkedIn: [Om Patalbansi](https://in.linkedin.com/in/om-patalbansi-0b6879350)

---

## 📞 Support

For backend issues: Create GitHub issue or contact `support@civico.gov`

---

## 🗺️ Roadmap

- [ ] Email notifications for status updates
- [ ] SMS notifications
- [ ] Advanced filtering and search
- [ ] Pagination for large datasets
- [ ] User profiles and history
- [ ] Dashboard analytics
- [ ] Integration with payment systems
- [ ] GraphQL API alternative
- [ ] WebSocket for real-time updates

---

**Last Updated**: 2026-05-24
**Version**: 1.0.0
**Status**: Production Ready
