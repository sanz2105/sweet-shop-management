# API Documentation - Sweet Shop Management System

## Base URL
```
http://localhost:5000/api
```

## Authentication
All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

---

## Authentication Endpoints

### Register User
**POST** `/auth/register`

Create a new user account.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (201 Created):**
```json
{
  "message": "User registered",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "userId": 1
}
```

**Error Responses:**
- `400 Bad Request`: Missing email or password
- `409 Conflict`: Email already registered

---

### Login User
**POST** `/auth/login`

Authenticate a user and receive a JWT token.

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Response (200 OK):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "userId": 1,
  "role": "user"
}
```

**Error Responses:**
- `400 Bad Request`: Missing email or password
- `401 Unauthorized`: Invalid email or password

---

## Sweets Endpoints

### Get All Sweets
**GET** `/sweets`

Retrieve a list of all available sweets.

**Headers Required:**
```
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "Chocolate Bar",
    "category": "Chocolate",
    "price": 5.99,
    "quantity": 100,
    "createdAt": "2024-01-15T10:30:00Z"
  },
  {
    "id": 2,
    "name": "Gummy Bears",
    "category": "Gummy",
    "price": 2.99,
    "quantity": 50,
    "createdAt": "2024-01-15T11:00:00Z"
  }
]
```

**Error Responses:**
- `401 Unauthorized`: No token provided or invalid token

---

### Search Sweets
**GET** `/sweets/search?name=...&category=...&minPrice=...&maxPrice=...`

Search and filter sweets by various criteria.

**Query Parameters:**
- `name` (optional): Search by sweet name (case-insensitive)
- `category` (optional): Filter by category
- `minPrice` (optional): Minimum price filter
- `maxPrice` (optional): Maximum price filter

**Example Request:**
```
GET /sweets/search?name=Chocolate&minPrice=5&maxPrice=10
```

**Headers Required:**
```
Authorization: Bearer <token>
```

**Response (200 OK):**
```json
[
  {
    "id": 1,
    "name": "Chocolate Bar",
    "category": "Chocolate",
    "price": 5.99,
    "quantity": 100
  }
]
```

---

### Add Sweet (Admin Only)
**POST** `/sweets`

Create a new sweet product.

**Headers Required:**
```
Authorization: Bearer <admin-token>
```

**Request Body:**
```json
{
  "name": "New Candy",
  "category": "Candy",
  "price": 1.99,
  "quantity": 200
}
```

**Response (201 Created):**
```json
{
  "id": 3,
  "name": "New Candy",
  "category": "Candy",
  "price": 1.99,
  "quantity": 200
}
```

**Error Responses:**
- `400 Bad Request`: Missing required fields
- `401 Unauthorized`: No token provided
- `403 Forbidden`: User is not admin

---

### Update Sweet (Admin Only)
**PUT** `/sweets/:id`

Update sweet details.

**Headers Required:**
```
Authorization: Bearer <admin-token>
```

**Request Body:**
```json
{
  "name": "Updated Candy",
  "category": "Premium Candy",
  "price": 2.99,
  "quantity": 150
}
```

**Response (200 OK):**
```json
{
  "id": 1,
  "name": "Updated Candy",
  "category": "Premium Candy",
  "price": 2.99,
  "quantity": 150
}
```

**Error Responses:**
- `400 Bad Request`: Missing required fields
- `401 Unauthorized`: No token provided
- `403 Forbidden`: User is not admin
- `404 Not Found`: Sweet ID not found

---

### Delete Sweet (Admin Only)
**DELETE** `/sweets/:id`

Remove a sweet from inventory.

**Headers Required:**
```
Authorization: Bearer <admin-token>
```

**Response (200 OK):**
```json
{
  "message": "Sweet deleted"
}
```

**Error Responses:**
- `401 Unauthorized`: No token provided
- `403 Forbidden`: User is not admin
- `404 Not Found`: Sweet ID not found

---

## Inventory Endpoints

### Purchase Sweet
**POST** `/sweets/:id/purchase`

Purchase a sweet and reduce its quantity.

**Headers Required:**
```
Authorization: Bearer <token>
```

**Request Body:**
```json
{
  "quantity": 5
}
```

**Response (200 OK):**
```json
{
  "message": "Purchase successful",
  "totalPrice": 29.95
}
```

**Error Responses:**
- `400 Bad Request`: Invalid quantity or insufficient stock
- `401 Unauthorized`: No token provided
- `404 Not Found`: Sweet ID not found

---

### Restock Sweet (Admin Only)
**POST** `/sweets/:id/restock`

Add quantity to a sweet (increase inventory).

**Headers Required:**
```
Authorization: Bearer <admin-token>
```

**Request Body:**
```json
{
  "quantity": 50
}
```

**Response (200 OK):**
```json
{
  "message": "Restock successful"
}
```

**Error Responses:**
- `400 Bad Request`: Invalid quantity
- `401 Unauthorized`: No token provided
- `403 Forbidden`: User is not admin
- `404 Not Found`: Sweet ID not found

---

## Response Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 400 | Bad Request - Invalid input or missing fields |
| 401 | Unauthorized - Missing or invalid token |
| 403 | Forbidden - User lacks required permissions |
| 404 | Not Found - Resource doesn't exist |
| 409 | Conflict - Resource already exists (e.g., duplicate email) |
| 500 | Server Error - Database or server issue |

---

## Example Usage with JavaScript (Axios)

```javascript
import axios from 'axios';

const API_BASE = 'http://localhost:5000/api';

// Register
async function register(email, password) {
  const res = await axios.post(`${API_BASE}/auth/register`, {
    email,
    password
  });
  return res.data.token;
}

// Login
async function login(email, password) {
  const res = await axios.post(`${API_BASE}/auth/login`, {
    email,
    password
  });
  localStorage.setItem('token', res.data.token);
  return res.data;
}

// Get all sweets
async function getSweets() {
  const token = localStorage.getItem('token');
  const res = await axios.get(`${API_BASE}/sweets`, {
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
}

// Search sweets
async function searchSweets(name, category) {
  const token = localStorage.getItem('token');
  const res = await axios.get(`${API_BASE}/sweets/search`, {
    params: { name, category },
    headers: { Authorization: `Bearer ${token}` }
  });
  return res.data;
}

// Purchase sweet
async function purchaseSweet(sweetId, quantity) {
  const token = localStorage.getItem('token');
  const res = await axios.post(
    `${API_BASE}/sweets/${sweetId}/purchase`,
    { quantity },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
}

// Add sweet (admin)
async function addSweet(name, category, price, quantity) {
  const token = localStorage.getItem('token');
  const res = await axios.post(
    `${API_BASE}/sweets`,
    { name, category, price, quantity },
    { headers: { Authorization: `Bearer ${token}` } }
  );
  return res.data;
}
```

---

## Rate Limiting
Currently no rate limiting is implemented. For production, consider implementing:
- IP-based rate limiting
- User-based rate limiting
- Token-based throttling

---

## CORS Policy
- **Allowed Origin**: http://localhost:3000 (development)
- **Allowed Methods**: GET, POST, PUT, DELETE
- **Allowed Headers**: Content-Type, Authorization

For production, configure CORS_ORIGIN in environment variables.

---

## Error Handling

All errors follow this format:
```json
{
  "message": "Descriptive error message"
}
```

Always check the response status code and message for proper error handling in your client application.

---

## Token Expiration
JWT tokens expire after **7 days**. Users need to login again to receive a new token.

---

## Security Considerations

1. **Never expose tokens**: Keep tokens secure in localStorage or secure cookies
2. **Use HTTPS**: In production, always use HTTPS for API calls
3. **Validate input**: All inputs are validated on the server
4. **Password hashing**: Passwords are hashed with bcryptjs (10 salt rounds)
5. **Role-based access**: Admin endpoints are protected and verified

---

## Pagination (Future Enhancement)
Currently, all sweets are returned in a single response. Future versions may include:
- Limit and offset parameters
- Cursor-based pagination
- Page-based pagination

---

## Sorting (Future Enhancement)
Future versions may support:
- Sort by price
- Sort by quantity
- Sort by creation date
- Multiple sort criteria

---

For more information, see the main [README.md](./README.md)
