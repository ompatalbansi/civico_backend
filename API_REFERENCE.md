# 📚 Civico API Reference Guide

**Quick reference for all API endpoints and usage examples**

---

## 🔗 Base URL

```
http://localhost:5000/{API_KEY}/v1
```

Replace `{API_KEY}` with the value from your `.env` file (e.g., `dev_key_123456`)

---

## 📑 Endpoints Overview

| Method | Endpoint | Purpose | Auth |
|--------|----------|---------|------|
| POST | `/complaints/register` | Register new complaint | ❌ No |
| GET | `/all` | Get all complaints | ❌ No |
| GET | `/:id` | Get complaint by ID | ❌ No |
| PATCH | `/:id/status` | Update status | ✅ Yes |
| DELETE | `/:id` | Delete complaint | ❌ No |
| POST | `/auth/loginadmin` | Admin login | ❌ No |
| GET | `/login/auth` | Check auth status | ✅ Yes |

---

## 🔑 Authentication

### Login Admin

Register a new complaint with complete details.

**Endpoint**:
```http
POST /{API_KEY}/v1/loginadmin
```

**Request**:
```bash
curl -X POST http://localhost:5000/API_KEY/v1/loginadmin \
  -H "Content-Type: application/json" \
  -d '{
    "userName": "admin",
    "password": "admin123"
  }'
```

**Response** (200 OK):
```json
{
  "message": "Login successful"
}
```

**Headers Set**:
```
Cookie: accessToken=eyJhbG...; refreshToken=eyJhbG...
```

**Status Codes**:
- `200` - Login successful
- `400` - Invalid username or password
- `500` - Server error

---

### Check Authentication Status

Verify if user is authenticated. Auto-refreshes token if needed.

**Endpoint**:
```http
GET /{API_KEY}/v1/login/auth
```

**Request**:
```bash
curl -X GET http://localhost:5000/API_KEY/v1/login/auth \
  -H "Cookie: accessToken=...; refreshToken=..."
```

**Response** (200 OK):
```json
{
  "msg": "authorized",
  "status": 200
}
```

**Response** (401 Unauthorized):
```json
{
  "msg": "unauthorized",
  "status": 401
}
```

**Auto-refresh Logic**:
- If `accessToken` valid → Return 200
- If `accessToken` expired but `refreshToken` valid → Generate new `accessToken`, return 200
- If both expired → Return 401, require re-login

---

## 📝 Complaint Endpoints

### Register Complaint

Register a new complaint with complete details.

**Endpoint**:
```http
POST /{API_KEY}/v1/complaints/register
```

**Request Headers**:
```
Content-Type: application/json
```

**Request Body**:
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "+91 9876543210",
  "address": "123 Main Street, City, State 12345",
  "category": "potholes",
  "subject": "Large pothole on main street",
  "description": "There is a large pothole causing traffic congestion and potential accidents.",
  "priority": "high",
  "status": "Pending"
}
```

**cURL Example**:
```bash
curl -X POST http://localhost:5000/dev_key_123456/v1/complaints/register \
  -H "Content-Type: application/json" \
  -d '{
    "fullName": "John Doe",
    "email": "john@example.com",
    "phone": "+91 9876543210",
    "address": "Main Street",
    "category": "potholes",
    "subject": "Pothole",
    "description": "Large pothole",
    "priority": "high",
    "status": "Pending"
  }'
```

**Response** (201 Created):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "+91 9876543210",
  "address": "Main Street",
  "category": "potholes",
  "subject": "Pothole",
  "description": "Large pothole",
  "priority": "high",
  "status": "Pending",
  "fileName": null,
  "createdAt": "2024-05-24T12:30:00.000Z",
  "updatedAt": "2024-05-24T12:30:00.000Z",
  "__v": 0
}
```

**Field Descriptions**:

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| fullName | String | ✅ Yes | Complainant's name |
| email | String | ✅ Yes | Must be unique |
| phone | String | ✅ Yes | Contact number |
| address | String | ✅ Yes | Issue location |
| category | String | ✅ Yes | See categories below |
| subject | String | ✅ Yes | Brief title |
| description | String | ✅ Yes | Detailed description |
| priority | String | ✅ Yes | low/medium/high/urgent |
| status | String | ✅ Yes | Usually "Pending" |

**Categories**:
- `garbage` - Sanitation/Garbage issues
- `potholes` - Road/Pothole issues
- `streetlight` - Lighting/Security issues
- `waterleakage` - Water infrastructure issues
- `other` - General inquiry

**Priority Levels**:
- `low` - Non-urgent
- `medium` - Moderate urgency
- `high` - High priority
- `urgent` - Critical/Emergency

**Status Codes**:
- `201` - Successfully created
- `400` - Bad request (validation error)
- `500` - Server error

---

### Get All Complaints

Retrieve all complaints sorted by newest first.

**Endpoint**:
```http
GET /{API_KEY}/v1/all
```

**cURL Example**:
```bash
curl -X GET http://localhost:5000/dev_key_123456/v1/all
```

**Axios Example** (JavaScript):
```javascript
const response = await axios.get(
  `${API_URL}/${API_KEY}/v1/all`
);
console.log(response.data);
```

**Response** (200 OK):
```json
[
  {
    "_id": "507f1f77bcf86cd799439011",
    "fullName": "John Doe",
    "email": "john@example.com",
    "phone": "+91 9876543210",
    "address": "Main Street",
    "category": "potholes",
    "subject": "Pothole",
    "priority": "high",
    "status": "Pending",
    "description": "Large pothole",
    "fileName": null,
    "createdAt": "2024-05-24T12:30:00.000Z",
    "updatedAt": "2024-05-24T12:30:00.000Z"
  },
  {
    "_id": "507f1f77bcf86cd799439012",
    "fullName": "Jane Smith",
    "email": "jane@example.com",
    ...
  }
]
```

**Features**:
- Sorted by `createdAt` descending (newest first)
- Returns all complaints (no pagination yet)
- No authentication required

**Status Codes**:
- `200` - Success
- `500` - Server error

---

### Get Complaint by ID

Retrieve specific complaint details.

**Endpoint**:
```http
GET /{API_KEY}/v1/{complaint_id}
```

**cURL Example**:
```bash
curl -X GET http://localhost:5000/dev_key_123456/v1/507f1f77bcf86cd799439011
```

**Axios Example**:
```javascript
const complaintId = '507f1f77bcf86cd799439011';
const response = await axios.get(
  `${API_URL}/${API_KEY}/v1/${complaintId}`
);
```

**Response** (200 OK):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "fullName": "John Doe",
  "email": "john@example.com",
  "phone": "+91 9876543210",
  "address": "Main Street",
  "category": "potholes",
  "subject": "Pothole",
  "description": "Large pothole",
  "priority": "high",
  "status": "Pending",
  "fileName": null,
  "createdAt": "2024-05-24T12:30:00.000Z",
  "updatedAt": "2024-05-24T12:30:00.000Z"
}
```

**Response** (404 Not Found):
```json
{
  "message": "Complaint not found"
}
```

**Status Codes**:
- `200` - Successfully retrieved
- `404` - Complaint not found
- `500` - Server error

---

### Update Complaint Status

Update the status of a complaint. **Requires authentication.**

**Endpoint**:
```http
PATCH /{API_KEY}/v1/{complaint_id}/status
```

**Request Headers**:
```
Content-Type: application/json
Cookie: accessToken=...; refreshToken=...
```

**Request Body**:
```json
{
  "status": "In Progress"
}
```

**cURL Example**:
```bash
curl -X PATCH http://localhost:5000/dev_key_123456/v1/507f1f77bcf86cd799439011/status \
  -H "Content-Type: application/json" \
  -H "Cookie: accessToken=eyJhbG..." \
  -d '{
    "status": "In Progress"
  }'
```

**Axios Example**:
```javascript
const response = await axios.patch(
  `${API_URL}/${API_KEY}/v1/${complaintId}/status`,
  { status: 'In Progress' },
  { withCredentials: true }
);
```

**Response** (200 OK):
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "fullName": "John Doe",
  "email": "john@example.com",
  "status": "In Progress",
  "updatedAt": "2024-05-24T14:45:00.000Z",
  ...
}
```

**Valid Statuses**:
- `Pending` - Initial status
- `In Progress` - Being worked on
- `Resolved` - Issue resolved

**Status Codes**:
- `200` - Successfully updated
- `401` - Unauthorized (no valid token)
- `404` - Complaint not found
- `500` - Server error

---

### Delete Complaint

Delete a complaint from the system.

**Endpoint**:
```http
DELETE /{API_KEY}/v1/{complaint_id}
```

**cURL Example**:
```bash
curl -X DELETE http://localhost:5000/dev_key_123456/v1/507f1f77bcf86cd799439011
```

**Axios Example**:
```javascript
const response = await axios.delete(
  `${API_URL}/${API_KEY}/v1/${complaintId}`
);
```

**Response** (200 OK):
```json
{
  "deletedCount": 1,
  "ok": 1
}
```

**Response** (404 Not Found):
```json
{
  "message": "Complaint not found"
}
```

**Status Codes**:
- `200` - Successfully deleted
- `404` - Complaint not found
- `500` - Server error

---

## 🔍 Common Usage Examples

### JavaScript (Axios)

```javascript
import axios from 'axios';

const API_URL = 'http://localhost:5000';
const API_KEY = 'dev_key_123456';

// Create complaint
async function registerComplaint(data) {
  try {
    const response = await axios.post(
      `${API_URL}/${API_KEY}/v1/complaints/register`,
      data
    );
    console.log('Complaint registered:', response.data._id);
    return response.data;
  } catch (error) {
    console.error('Error:', error.response.data.message);
  }
}

// Get all complaints
async function getAllComplaints() {
  const response = await axios.get(`${API_URL}/${API_KEY}/v1/all`);
  console.log(`Found ${response.data.length} complaints`);
  return response.data;
}

// Get specific complaint
async function getComplaint(id) {
  const response = await axios.get(`${API_URL}/${API_KEY}/v1/${id}`);
  return response.data;
}

// Update status
async function updateStatus(id, status) {
  const response = await axios.patch(
    `${API_URL}/${API_KEY}/v1/${id}/status`,
    { status },
    { withCredentials: true }
  );
  return response.data;
}

// Admin login
async function loginAdmin(userName, password) {
  const response = await axios.post(
    `${API_URL}/${API_KEY}/v1/loginadmin`,
    { userName, password },
    { withCredentials: true }
  );
  return response.data;
}
```

### Python (Requests)

```python
import requests

API_URL = 'http://localhost:5000'
API_KEY = 'dev_key_123456'

# Register complaint
def register_complaint(data):
    url = f'{API_URL}/{API_KEY}/v1/complaints/register'
    response = requests.post(url, json=data)
    return response.json()

# Get all complaints
def get_all_complaints():
    url = f'{API_URL}/{API_KEY}/v1/all'
    response = requests.get(url)
    return response.json()

# Get complaint by ID
def get_complaint(complaint_id):
    url = f'{API_URL}/{API_KEY}/v1/{complaint_id}'
    response = requests.get(url)
    return response.json()

# Update status
def update_status(complaint_id, status):
    url = f'{API_URL}/{API_KEY}/v1/{complaint_id}/status'
    response = requests.patch(url, json={'status': status})
    return response.json()
```

### cURL

```bash
# Register complaint
curl -X POST http://localhost:5000/API_KEY/v1/complaints/register \
  -H "Content-Type: application/json" \
  -d '{"fullName":"John","email":"john@test.com",...}'

# Get all complaints
curl http://localhost:5000/API_KEY/v1/all

# Get specific complaint
curl http://localhost:5000/API_KEY/v1/507f1f77bcf86cd799439011

# Update status
curl -X PATCH http://localhost:5000/API_KEY/v1/507f1f77bcf86cd799439011/status \
  -H "Content-Type: application/json" \
  -H "Cookie: accessToken=..." \
  -d '{"status":"In Progress"}'

# Delete complaint
curl -X DELETE http://localhost:5000/API_KEY/v1/507f1f77bcf86cd799439011
```

---

## 🚨 Error Responses

### 400 Bad Request
```json
{
  "message": "Invalid email format",
  "cause": "data not save to db",
  "status": 400
}
```

### 401 Unauthorized
```json
{
  "msg": "unauthorized",
  "status": 401
}
```

### 404 Not Found
```json
{
  "message": "Complaint not found"
}
```

### 500 Server Error
```json
{
  "message": "E11000 duplicate key error",
  "cause": "data not save to db",
  "status": 500
}
```

---

## 📊 Data Validation

### Email Validation
- Must be valid email format
- Must be unique across all complaints
- Cannot be empty

### Phone Validation
- Should be valid phone number format
- Any format accepted (will be stored as-is)

### Priority Validation
- Must be one of: `low`, `medium`, `high`, `urgent`
- Case-sensitive

### Category Validation
- Must be one of: `garbage`, `potholes`, `streetlight`, `waterleakage`, `other`
- Case-sensitive

### Status Validation
- Valid values: `Pending`, `In Progress`, `Resolved`
- Case-sensitive

---

## 📈 Rate Limiting

- **Limit**: 100 requests per 15 minutes
- **Per**: IP address
- **Response Header**: `RateLimit-Limit`, `RateLimit-Remaining`, `RateLimit-Reset`

When limit exceeded:
```json
{
  "error": "Too many requests, please try again later."
}
```

---

## 🔐 Security Headers

All responses include:
```
X-Content-Type-Options: nosniff
X-Frame-Options: DENY
X-XSS-Protection: 1; mode=block
Strict-Transport-Security: max-age=31536000
```

---

## 📚 Testing Tools

### Postman
1. Import API collection
2. Set `{{API_KEY}}` variable
3. Test each endpoint

### Thunder Client (VS Code)
1. Install extension
2. Create requests for each endpoint
3. Test locally

### Insomnia
1. Create workspace
2. Add requests for each endpoint
3. Organize in folders

---

## ✅ Testing Checklist

- [ ] All endpoints respond with correct status codes
- [ ] POST returns created resource
- [ ] GET returns valid JSON
- [ ] PATCH updates correctly
- [ ] DELETE removes from database
- [ ] Error responses are formatted correctly
- [ ] Authentication works properly
- [ ] Rate limiting works
- [ ] CORS headers present
- [ ] Security headers present

---

**For more details, see full DOCUMENTATION.md files**

Last Updated: 2026-05-24
