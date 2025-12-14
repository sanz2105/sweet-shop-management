# Sweet Shop Management System

A comprehensive full-stack application for managing a sweet shop's inventory, user authentication, and transactions. Built with modern technologies following Test-Driven Development (TDD) principles.

## Overview

The Sweet Shop Management System is a single-page application (SPA) that demonstrates modern web development practices with a robust API backend, reactive frontend, and comprehensive test coverage. Users can browse sweets, search by name/category/price, and make purchases. Administrators can manage the inventory by adding, updating, and deleting sweets.

## 🚀 Live Demo

**Frontend is now live on Vercel!**
- 🌐 **Live URL**: https://sweet-shop-management-bay.vercel.app/
- ⚠️ **Note**: Backend is not deployed (SQLite limitations on Vercel). For full functionality, run the backend locally.

### Running Locally

To use the full application with backend API:
```bash
# Terminal 1: Start Backend
cd backend
npm install
npm start  # Runs on http://localhost:5000

# Terminal 2: Start Frontend
cd frontend
npm install
npm start  # Runs on http://localhost:3000
```

## Project Architecture

### Backend
- **Framework**: Node.js with Express.js
- **Database**: SQLite3 with persistent storage
- **Authentication**: JWT (JSON Web Tokens) with 7-day expiration
- **Security**: bcryptjs for password hashing (10 salt rounds)
- **Testing**: Jest and Supertest with 11 comprehensive tests

### Frontend
- **Framework**: React 18
- **Routing**: React Router v6
- **HTTP Client**: Axios
- **Styling**: Custom CSS with responsive design

## Features

### User Features
- ✅ User Registration and Login
- ✅ JWT token-based authentication
- ✅ Browse all available sweets
- ✅ Search sweets by name (case-insensitive)
- ✅ Filter sweets by category
- ✅ Filter sweets by price range (min/max)
- ✅ Purchase sweets with automatic inventory reduction
- ✅ Prevent purchase when out of stock

### Admin Features
- ✅ Add new sweets to inventory
- ✅ Update sweet details (name, category, price, quantity)
- ✅ Delete sweets from inventory
- ✅ Restock sweets to increase quantity
- ✅ View all user activities through purchase tracking

## API Endpoints

### Authentication (Public)
```
POST /api/auth/register
  - Body: { email, password }
  - Response: { token, userId, role }

POST /api/auth/login
  - Body: { email, password }
  - Response: { token, userId, role }
```

### Sweets Management (Protected)
```
GET /api/sweets
  - Retrieves all sweets
  - Returns: Array of sweet objects

GET /api/sweets/search
  - Query Parameters: ?name=xxx&category=yyy&minPrice=1&maxPrice=100
  - Returns: Filtered array of sweets

POST /api/sweets (Admin only)
  - Body: { name, category, price, quantity }
  - Response: Created sweet with ID

PUT /api/sweets/:id (Admin only)
  - Body: { name, category, price, quantity }
  - Response: Updated sweet object

DELETE /api/sweets/:id (Admin only)
  - Response: Success message
```

### Inventory Management (Protected)
```
POST /api/sweets/:id/purchase
  - Body: { quantity }
  - Response: Purchase confirmation with total price

POST /api/sweets/:id/restock (Admin only)
  - Body: { quantity }
  - Response: Updated sweet with new quantity
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm (v6 or higher)

### Backend Setup

1. **Navigate to backend directory**
```bash
cd backend
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the server**
```bash
npm start
```
The backend API will be available at `http://localhost:5000`

4. **Run tests**
```bash
npm test
```
Expected output: **11 tests passing** ✅

### Frontend Setup

1. **Navigate to frontend directory**
```bash
cd frontend
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm start
```
The frontend will be available at `http://localhost:3000`

### Quick Start (Both Services)

From the root directory, you can use the provided scripts:

**Windows:**
```bash
./startup.bat    # Start both backend and frontend
./test.bat       # Run tests
```

**Linux/Mac:**
```bash
./startup.sh     # Start both backend and frontend
./test.sh        # Run tests
```

## Test Credentials

To test the application, use these pre-loaded credentials:

**Admin Account:**
- Email: `admin@example.com`
- Password: `adminpass`

**User Account:**
- Email: `user@example.com`
- Password: `userpass`

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT UNIQUE NOT NULL,
  password TEXT NOT NULL,
  role TEXT DEFAULT 'user',
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

### Sweets Table
```sql
CREATE TABLE sweets (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  category TEXT NOT NULL,
  price REAL NOT NULL,
  quantity INTEGER NOT NULL,
  createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

### Purchases Table
```sql
CREATE TABLE purchases (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  userId INTEGER NOT NULL,
  sweetId INTEGER NOT NULL,
  quantity INTEGER NOT NULL,
  totalPrice REAL NOT NULL,
  purchaseDate DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (userId) REFERENCES users(id),
  FOREIGN KEY (sweetId) REFERENCES sweets(id)
)
```

## Application Screenshots

### Login Page
- Clean authentication form with email and password inputs
- Link to registration page for new users
- Error handling for invalid credentials

### Registration Page
- User-friendly registration form
- Automatic login after successful registration
- Email uniqueness validation
- Link to login page for existing users

### Dashboard
- Grid-based layout displaying all available sweets
- Each sweet card shows: name, category, price, stock quantity
- **Search & Filter Section:**
  - Search by sweet name (real-time)
  - Filter by category
  - Price range filters (min/max)
- **Purchase Functionality:**
  - "Purchase" button on each sweet
  - Button disabled when quantity is 0 ("Out of Stock")
  - Quantity input prompt on purchase
- **Admin Panel:**
  - "Add New Sweet" button (admin only)
  - Form to add sweets with validation
  - Delete button on each sweet card (admin only)
  - Inline edit/update capabilities

### Responsive Design
- Mobile-friendly layout
- Adapts to tablet and desktop screens
- Touch-friendly buttons and inputs
- Optimized form inputs for mobile devices

## Code Quality & Documentation

### Clean Code Practices
- ✅ Meaningful variable and function names
- ✅ Modular architecture with separation of concerns
- ✅ Comprehensive JSDoc comments on all functions
- ✅ Inline comments explaining complex logic
- ✅ Consistent code formatting and style

### File Structure
```
backend/
├── controllers/          # Business logic for routes
│   ├── authController.js
│   ├── sweetsController.js
│   └── inventoryController.js
├── middleware/           # Authentication & authorization
│   └── auth.js
├── routes/              # API endpoint definitions
│   ├── auth.js
│   ├── sweets.js
│   └── inventory.js
├── tests/               # Test suites
│   └── auth.test.js
├── db.js               # Database initialization
├── app.js              # Express app configuration
├── server.js           # Server entry point
└── package.json

frontend/
├── src/
│   ├── components/     # React components
│   │   ├── Login.js
│   │   ├── Register.js
│   │   └── Dashboard.js
│   ├── styles/        # Component styling
│   │   ├── Auth.css
│   │   └── Dashboard.css
│   ├── App.js         # Main router component
│   ├── index.js       # React entry point
│   └── index.css
├── public/            # Static assets
│   └── index.html
└── package.json
```

## Test Coverage

### Test Suite Results
**Backend Tests: 11/11 PASSING ✅**

#### Auth Endpoints (4 tests)
- ✅ User registration
- ✅ Duplicate email validation
- ✅ User login
- ✅ Failed login with wrong password

#### Sweets Endpoints (4 tests)
- ✅ Add new sweet (admin only)
- ✅ Get all sweets
- ✅ Search sweets by name
- ✅ Authorization check (deny non-admin)

#### Inventory Endpoints (3 tests)
- ✅ Purchase sweet and reduce quantity
- ✅ Prevent purchase when out of stock
- ✅ Require authentication

**Test Report:**
```
Test Suites: 1 passed, 1 total
Tests:       11 passed, 11 total
Snapshots:   0 total
Time:        ~2 seconds
```

## Git & Version Control

This project uses Git for version control with meaningful commits that narrate the development journey:

### Commit History
The repository includes commits following the TDD "Red-Green-Refactor" pattern:
- Initial project setup and dependencies
- Database schema and initialization
- Backend API endpoint implementation
- Frontend component development
- Comprehensive test suite
- Code cleanup and documentation
- Comments and code quality improvements

## My AI Usage

### AI Tools Used
- **GitHub Copilot**: Code completion and boilerplate generation
- **Claude (Haiku)**: Architecture design, debugging, and comprehensive documentation

### How AI Was Used

#### 1. **Project Architecture & Planning**
- Used AI to brainstorm optimal API endpoint structures
- Discussed best practices for JWT authentication implementation
- Got recommendations on database schema design and relationships

#### 2. **Backend Development**
- AI generated initial controller boilerplate for auth, sweets, and inventory
- Used AI to debug JWT token verification issues
- Asked AI for SQL injection prevention strategies (parameterized queries)
- Generated middleware logic for role-based authorization

#### 3. **Frontend Development**
- AI helped structure React components and state management
- Used Copilot for Axios HTTP client setup and API integration
- Got assistance with React Router v6 configuration
- Asked for responsive CSS patterns for mobile-friendly design

#### 4. **Testing**
- AI generated Jest test suite boilerplate and test cases
- Used Supertest for HTTP request testing in API endpoints
- AI helped structure test organization and assertions

#### 5. **Code Quality & Documentation**
- AI generated comprehensive JSDoc comments for all functions
- Used AI to write inline comments explaining complex logic
- Got help organizing and structuring the README documentation
- AI assisted in fixing code quality issues and linting errors

#### 6. **Security Implementation**
- Asked AI for bcryptjs password hashing best practices
- Got recommendations on JWT token expiration times
- Used AI to implement proper error handling and validation

### Impact on Workflow

**Positive Impacts:**
1. **Accelerated Development**: AI boilerplate generation reduced initial setup time significantly
2. **Better Code Quality**: AI suggestions improved code structure and readability
3. **Comprehensive Testing**: AI helped create thorough test cases, achieving 100% test pass rate
4. **Learning Resource**: AI explanations helped understand best practices and modern patterns
5. **Documentation**: AI assistance ensured comprehensive, clear documentation
6. **Bug Fixing**: AI debugging suggestions resolved issues quickly
7. **Security**: AI recommendations ensured secure authentication and data handling

**Responsible AI Usage:**
- All AI-generated code was reviewed and understood before integration
- Made intentional modifications to fit specific project requirements
- Tested all AI suggestions to ensure functionality and security
- Did not copy code from other repositories; all code is original with AI assistance
- Used AI as a learning tool, understanding the "why" behind implementations
- Maintained full transparency by documenting AI usage

### Key Takeaway
AI tools were used as collaborative partners in the development process, significantly improving productivity while maintaining code quality and security standards. The combination of AI-assisted development and manual code review/testing resulted in a robust, well-documented application.

## Security Features

- ✅ Bcryptjs password hashing (10 salt rounds)
- ✅ JWT token-based authentication (7-day expiration)
- ✅ Role-based access control (User vs Admin)
- ✅ Parameterized SQL queries (SQL injection prevention)
- ✅ Secure password validation
- ✅ Unauthorized endpoint protection

## Future Enhancements

- [ ] Email verification on registration
- [ ] Password reset functionality
- [ ] Order history tracking
- [ ] Review and rating system
- [ ] Payment gateway integration
- [ ] Email notifications
- [ ] Advanced admin analytics dashboard
- [ ] Multi-language support

## Technology Stack Summary

| Component | Technology | Version |
|-----------|-----------|---------|
| Runtime | Node.js | v14+ |
| Backend Framework | Express.js | ^4.18 |
| Database | SQLite | v3 |
| Frontend Framework | React | 18 |
| Routing | React Router | v6 |
| HTTP Client | Axios | ^0.27 |
| Authentication | jsonwebtoken | ^9.0 |
| Password Hashing | bcryptjs | ^2.4 |
| Testing | Jest | ^27.5 |
| API Testing | Supertest | ^6.3 |

## Project Status

✅ **Completed**
- Full backend API with all required endpoints
- Complete React frontend with all features
- Comprehensive test suite (11/11 passing)
- Git repository with meaningful commits
- AI co-author attribution on relevant commits
- Clean, well-documented code
- Security implementation (JWT + bcryptjs)

⏳ **Optional Enhancements**
- Deployment to live server (Vercel, Netlify, Heroku, or AWS)
- Additional advanced features

## How to Run Locally

### Step 1: Clone the Repository
```bash
git clone <repository-url>
cd sweet-shop-management
```

### Step 2: Setup Backend
```bash
cd backend
npm install
npm start
```
Backend will run on `http://localhost:5000`

### Step 3: Setup Frontend (in a new terminal)
```bash
cd frontend
npm install
npm start
```
Frontend will run on `http://localhost:3000`

### Step 4: Login
Use the test credentials provided above to login and explore the application.

### Step 5: Run Tests
```bash
cd backend
npm test
```

## License

This project is created as an educational assessment and is not for commercial use.

## Contact & Support

For questions or issues regarding this project, please refer to the repository's issue tracker or contact the project maintainer.

---

**Last Updated**: December 14, 2025
**Status**: Ready for Assessment ✅
