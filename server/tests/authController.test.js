const request = require('supertest');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const app = require('../server');
const User = require('../models/User');
const { resetBlacklistedTokens } = require('../services/sessionService');

// Mock the logger to avoid console output during tests
jest.mock('../utils/logger', () => ({
  error: jest.fn(),
  warn: jest.fn(),
  info: jest.fn(),
  debug: jest.fn()
}));

describe('Auth Controller', () => {
  let server;
  
  beforeAll(async () => {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/skillswap_test', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    
    server = app.listen(5001); // Use different port for tests
  });

  afterAll(async () => {
    // Clean up database and close connections
    await User.deleteMany({});
    await mongoose.connection.close();
    server.close();
  });

  beforeEach(async () => {
    // Clean up database before each test
    await User.deleteMany({});
    // Reset blacklisted tokens to avoid conflicts
    resetBlacklistedTokens();
  });

  afterEach(async () => {
    // Additional cleanup after each test
    await User.deleteMany({});
    resetBlacklistedTokens();
  });

  describe('POST /api/auth/register', () => {
    it('should register a new user successfully', async () => {
      const userData = {
        name: 'Test User',
        email: 'test_register@example.com', // Unique email
        password: 'password123',
        location: 'Test City'
      };

      const response = await request(server)
        .post('/api/auth/register')
        .send(userData)
        .expect(201);

      expect(response.body).toHaveProperty('_id');
      expect(response.body.name).toBe(userData.name);
      expect(response.body.email).toBe(userData.email);
      expect(response.body).toHaveProperty('accessToken');
      expect(response.body).toHaveProperty('refreshToken');
    });

    it('should not register a user with existing email', async () => {
      const userData = {
        name: 'Test User',
        email: 'test_duplicate@example.com', // Unique email
        password: 'password123',
        location: 'Test City'
      };

      // Create user first
      await request(server)
        .post('/api/auth/register')
        .send(userData);

      // Try to create the same user again
      const response = await request(server)
        .post('/api/auth/register')
        .send(userData)
        .expect(400);

      expect(response.body.message).toBe('User already exists');
    });

    it('should not register a user with missing required fields', async () => {
      const userData = {
        name: 'Test User'
        // Missing email and password
      };

      const response = await request(server)
        .post('/api/auth/register')
        .send(userData)
        .expect(400);
    });
  });

  describe('POST /api/auth/login', () => {
    const userData = {
      name: 'Login Test User',
      email: 'test_login@example.com', // Unique email
      password: 'password123',
      location: 'Test City'
    };

    beforeEach(async () => {
      // Create a user for login tests
      await request(server)
        .post('/api/auth/register')
        .send(userData);
    });

    it('should login a user successfully', async () => {
      const response = await request(server)
        .post('/api/auth/login')
        .send({
          email: userData.email,
          password: userData.password
        })
        .expect(200);

      expect(response.body).toHaveProperty('_id');
      expect(response.body.name).toBe(userData.name);
      expect(response.body.email).toBe(userData.email);
      expect(response.body).toHaveProperty('accessToken');
      expect(response.body).toHaveProperty('refreshToken');
    });

    it('should not login with incorrect password', async () => {
      const response = await request(server)
        .post('/api/auth/login')
        .send({
          email: userData.email,
          password: 'wrongpassword'
        })
        .expect(401);

      expect(response.body.message).toBe('Invalid email or password');
    });

    it('should not login with non-existent email', async () => {
      const response = await request(server)
        .post('/api/auth/login')
        .send({
          email: 'nonexistent@example.com',
          password: 'password123'
        })
        .expect(401);

      expect(response.body.message).toBe('Invalid email or password');
    });
  });

  describe('POST /api/auth/logout', () => {
    let authToken;

    beforeEach(async () => {
      // Register and login to get auth token
      const userData = {
        name: 'Logout Test User',
        email: 'test_logout@example.com', // Unique email
        password: 'password123',
        location: 'Test City'
      };

      const registerResponse = await request(server)
        .post('/api/auth/register')
        .send(userData);

      authToken = registerResponse.body.accessToken;
    });

    it('should logout a user successfully', async () => {
      const response = await request(server)
        .post('/api/auth/logout')
        .set('Authorization', `Bearer ${authToken}`)
        .expect(200);

      expect(response.body.message).toBe('Logged out successfully');
    });
  });
});