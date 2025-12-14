const request = require('supertest');
const app = require('../app');
const db = require('../db');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const JWT_SECRET = 'your-secret-key-change-in-production';
let adminToken;
let userToken;
let sweetId;

// Clean up database before all tests
beforeAll((done) => {
  db.serialize(() => {
    db.run('DELETE FROM purchases');
    db.run('DELETE FROM sweets');
    db.run('DELETE FROM users', () => {
      // Create admin user
      const hashedPassword = bcrypt.hashSync('adminpass', 10);
      db.run(
        "INSERT INTO users (email, password, role) VALUES (?, ?, ?)",
        ['admin@example.com', hashedPassword, 'admin'],
        function() {
          adminToken = jwt.sign(
            { id: this.lastID, email: 'admin@example.com', role: 'admin' },
            JWT_SECRET,
            { expiresIn: '7d' }
          );
          done();
        }
      );
    });
  });
});

describe('Auth Endpoints', () => {
  test('should register a user', async () => {
    const res = await request(app).post('/api/auth/register').send({
      email: 'test@test.com',
      password: '123456',
    });

    expect(res.statusCode).toBe(201);
    expect(res.body.token).toBeDefined();
    expect(res.body.userId).toBeDefined();
    userToken = res.body.token;
  });

  test('should not register with duplicate email', async () => {
    await request(app).post('/api/auth/register').send({
      email: 'duplicate@test.com',
      password: '123456',
    });

    const res = await request(app).post('/api/auth/register').send({
      email: 'duplicate@test.com',
      password: '123456',
    });

    expect(res.statusCode).toBe(409);
  });

  test('should login a user', async () => {
    await request(app).post('/api/auth/register').send({
      email: 'login@test.com',
      password: 'password123',
    });

    const res = await request(app).post('/api/auth/login').send({
      email: 'login@test.com',
      password: 'password123',
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
    expect(res.body.role).toBe('user');
  });

  test('should fail login with wrong password', async () => {
    const res = await request(app).post('/api/auth/login').send({
      email: 'login@test.com',
      password: 'wrongpassword',
    });

    expect(res.statusCode).toBe(401);
  });
});

describe('Sweets Endpoints', () => {
  test('should add a sweet (admin only)', async () => {
    const res = await request(app)
      .post('/api/sweets')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'Chocolate Bar',
        category: 'Chocolate',
        price: 5.99,
        quantity: 100,
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.name).toBe('Chocolate Bar');
    sweetId = res.body.id;
  });

  test('should get all sweets', async () => {
    const res = await request(app)
      .get('/api/sweets')
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('should search sweets by name', async () => {
    await request(app)
      .post('/api/sweets')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({
        name: 'Gummy Bears',
        category: 'Gummy',
        price: 2.99,
        quantity: 50,
      });

    const res = await request(app)
      .get('/api/sweets/search?name=Gummy')
      .set('Authorization', `Bearer ${userToken}`);

    expect(res.statusCode).toBe(200);
    expect(res.body.some(s => s.name.includes('Gummy'))).toBe(true);
  });

  test('should deny non-admin from adding sweets', async () => {
    const res = await request(app)
      .post('/api/sweets')
      .set('Authorization', `Bearer ${userToken}`)
      .send({
        name: 'Lollipop',
        category: 'Candy',
        price: 1.99,
        quantity: 200,
      });

    expect(res.statusCode).toBe(403);
  });

  test('should require authentication', async () => {
    const res = await request(app).get('/api/sweets');

    expect(res.statusCode).toBe(401);
  });
});

describe('Inventory Endpoints', () => {
  test('should purchase a sweet and reduce quantity', async () => {
    const res = await request(app)
      .post(`/api/sweets/${sweetId}/purchase`)
      .set('Authorization', `Bearer ${userToken}`)
      .send({ quantity: 5 });

    expect(res.statusCode).toBe(200);
    expect(res.body.totalPrice).toBeCloseTo(29.95, 2);
  });

  test('should fail purchase if out of stock', async () => {
    const res = await request(app)
      .post(`/api/sweets/${sweetId}/purchase`)
      .set('Authorization', `Bearer ${userToken}`)
      .send({ quantity: 1000 });

    expect(res.statusCode).toBe(400);
  });
});
