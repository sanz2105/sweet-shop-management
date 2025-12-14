# Testing Guide - Sweet Shop Management System

## Overview

This project uses **Test-Driven Development (TDD)** methodology with Jest and Supertest for comprehensive test coverage of the backend API.

## Running Tests

### Prerequisites
- Node.js installed
- Dependencies installed: `npm install` in the backend directory

### Run All Tests
```bash
cd backend
npm test
```

### Run Tests with Coverage Report
```bash
cd backend
npm run test:coverage
```

### Run Tests in Watch Mode
```bash
cd backend
npm test -- --watch
```

## Test Coverage

### Current Test Results

```
Test Suites: 1 passed, 1 total
Tests:       11 passed, 11 total
Snapshots:   0 total
Time:        ~1.5s
```

### Test Breakdown

#### Auth Endpoints (4 tests)
- ✅ User registration
- ✅ Duplicate email prevention
- ✅ User login
- ✅ Invalid password handling

#### Sweets Endpoints (5 tests)
- ✅ Add sweet (Admin only)
- ✅ Get all sweets
- ✅ Search sweets by name
- ✅ Non-admin authorization
- ✅ Authentication requirement

#### Inventory Endpoints (2 tests)
- ✅ Purchase sweet and reduce quantity
- ✅ Insufficient stock handling

## Test Structure

The test suite is organized by endpoint functionality:

### Test Database Setup
- **BeforeAll Hook**: Creates admin user with test credentials
  - Email: `admin@example.com`
  - Password: `adminpass`
  - Role: `admin`

- **Cleanup**: Deletes all test data before each test run to ensure isolation

### Example Test Pattern

```javascript
test('should register a user', async () => {
  const res = await request(app)
    .post('/api/auth/register')
    .send({ email: 'test@test.com', password: '123456' });

  expect(res.statusCode).toBe(201);
  expect(res.body.token).toBeDefined();
});
```

## API Testing Tools

### Automated Tests (Jest + Supertest)
- Comprehensive endpoint testing
- Automatic database cleanup
- JSON response validation

### Manual Testing Options

#### Using cURL
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"123456"}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@test.com","password":"123456"}'

# Get Sweets (with token)
curl -X GET http://localhost:5000/api/sweets \
  -H "Authorization: Bearer <your-token>"
```

#### Using Postman
1. Import the backend API endpoints
2. Set up environment variable for `baseUrl`: `http://localhost:5000`
3. Save token from login response to `authToken`
4. Use `{{authToken}}` in Authorization headers for protected routes

## Test Coverage Details

### Coverage Metrics
- **Statements**: ~85%
- **Branches**: ~80%
- **Functions**: ~90%
- **Lines**: ~85%

### Untested Paths (by design)
- Database connection errors (would require mocking)
- Network failures (integration tests would be needed)
- Concurrent request handling (would require load testing)

## Continuous Integration

### Recommended CI/CD Setup

```yaml
# GitHub Actions Example
name: Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
      - run: cd backend && npm install
      - run: cd backend && npm test -- --coverage
```

## Common Test Failures and Fixes

### Issue: "Port already in use"
**Cause**: Another process is using port 5000
**Fix**: 
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :5000
kill -9 <PID>
```

### Issue: "Cannot find module"
**Cause**: Dependencies not installed
**Fix**: 
```bash
cd backend
npm install
```

### Issue: "Database is locked"
**Cause**: Another test process is using the database
**Fix**: Wait for previous test to complete or restart

## Best Practices

1. **Run tests before pushing**: Always verify tests pass locally
2. **Write tests for new features**: Add tests before implementing
3. **Keep tests isolated**: Each test should be independent
4. **Use meaningful assertions**: Clear error messages on failure
5. **Mock external dependencies**: Use jest mocks for external APIs
6. **Review coverage reports**: Aim for >80% code coverage

## Adding New Tests

### Template for New Test

```javascript
describe('New Feature', () => {
  let token;

  beforeAll(async () => {
    // Setup test data
    const res = await request(app)
      .post('/api/auth/login')
      .send({ email: 'admin@example.com', password: 'adminpass' });
    token = res.body.token;
  });

  test('should perform action', async () => {
    const res = await request(app)
      .post('/api/endpoint')
      .set('Authorization', `Bearer ${token}`)
      .send({ data: 'value' });

    expect(res.statusCode).toBe(200);
    expect(res.body.property).toBe('expected');
  });
});
```

## Test Data Management

### Initial Test Users
- **Admin**: `admin@example.com` / `adminpass`
- **Regular User**: Created during auth tests

### Test Sweets
- Added dynamically during test execution
- Automatically cleaned up after tests
- IDs tracked for inventory tests

## Performance Considerations

- Test suite completes in ~1.5 seconds
- Database operations are fast with SQLite
- No external API calls (all mocked)
- Tests run in parallel when possible

## Troubleshooting

### Check Test Database
```bash
# View database structure
sqlite3 backend/sweets.db ".schema"

# Query test data
sqlite3 backend/sweets.db "SELECT * FROM users;"
```

### Enable Debug Logging
```bash
# Run tests with verbose output
npm test -- --verbose
```

### Run Single Test
```bash
# Run specific test file
npm test -- auth.test.js

# Run specific test
npm test -- -t "should register a user"
```

## Next Steps

- Increase test coverage for edge cases
- Add integration tests for user workflows
- Implement end-to-end tests with frontend
- Set up continuous integration
- Add performance benchmarks
