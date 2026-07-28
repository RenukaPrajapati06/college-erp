const request = require('supertest');
const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

process.env.NODE_ENV = 'test';
process.env.JWT_SECRET = 'testsecret';
process.env.JWT_REFRESH_SECRET = 'testrefreshsecret';

const app = require('../server');

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();
  const uri = mongoServer.getUri();
  await mongoose.connect(uri);
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe('Auth API', () => {
  test('should signup a new user successfully', async () => {
    const res = await request(app)
      .post('/api/auth/signup')
      .send({
        name: 'Test User',
        email: 'testuser@test.com',
        password: 'password123',
        role: 'student',
        phone: '9999999999'
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.message).toBe('User registered successfully');
  });

  test('should not signup with duplicate email', async () => {
    const res = await request(app)
      .post('/api/auth/signup')
      .send({
        name: 'Another User',
        email: 'testuser@test.com', // same email as above
        password: 'password123',
        role: 'student',
        phone: '9999999999'
      });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe('User already exists');
  });

  test('should not signup with short password', async () => {
    const res = await request(app)
      .post('/api/auth/signup')
      .send({
        name: 'Short Pass User',
        email: 'shortpass@test.com',
        password: '123',
        role: 'student',
        phone: '9999999999'
      });

    expect(res.statusCode).toBe(400);
  });

  test('should login successfully with correct credentials', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'testuser@test.com',
        password: 'password123'
      });

    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('accessToken');
    expect(res.body.user.email).toBe('testuser@test.com');
  });

  test('should not login with wrong password', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'testuser@test.com',
        password: 'wrongpassword'
      });

    expect(res.statusCode).toBe(400);
    expect(res.body.message).toBe('Invalid credentials');
  });

  test('should not login with non-existent email', async () => {
    const res = await request(app)
      .post('/api/auth/login')
      .send({
        email: 'doesnotexist@test.com',
        password: 'password123'
      });

    expect(res.statusCode).toBe(400);
  });
});