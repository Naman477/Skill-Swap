const request = require('supertest');
const mongoose = require('mongoose');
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

describe('Integration Tests', () => {
  let server;
  
  beforeAll(async () => {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/skillswap_test', {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    
    server = app.listen(5003); // Use different port for tests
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

  describe('Complete Authentication Flow', () => {
    const userData = {
      name: 'Integration Test User',
      email: 'test_integration@example.com',
      password: 'password123',
      location: 'Test City'
    };

    it('should complete the full authentication flow', async () => {
      // 1. Register a new user
      let response = await request(server)
        .post('/api/auth/register')
        .send(userData)
        .expect(201);

      expect(response.body).toHaveProperty('_id');
      expect(response.body).toHaveProperty('accessToken');
      expect(response.body).toHaveProperty('refreshToken');
      
      const { accessToken, refreshToken } = response.body;

      // 2. Access protected route with access token
      response = await request(server)
        .get('/api/auth/profile')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200);

      expect(response.body.name).toBe(userData.name);
      expect(response.body.email).toBe(userData.email);

      // 3. Update user profile
      const updatedData = {
        name: 'Updated Test User',
        location: 'Updated City',
        skillsOffered: ['JavaScript', 'React'],
        skillsWanted: ['Python', 'Django']
      };

      response = await request(server)
        .put('/api/auth/profile')
        .set('Authorization', `Bearer ${accessToken}`)
        .send(updatedData)
        .expect(200);

      expect(response.body.name).toBe(updatedData.name);
      expect(response.body.location).toBe(updatedData.location);
      expect(response.body.skillsOffered).toEqual(updatedData.skillsOffered);
      expect(response.body.skillsWanted).toEqual(updatedData.skillsWanted);

      // 4. Logout
      response = await request(server)
        .post('/api/auth/logout')
        .set('Authorization', `Bearer ${accessToken}`)
        .expect(200);

      expect(response.body.message).toBe('Logged out successfully');
    });

    it('should handle token refresh correctly', async () => {
      // Register a user
      let response = await request(server)
        .post('/api/auth/register')
        .send(userData)
        .expect(201);

      const { refreshToken } = response.body;

      // Refresh token
      response = await request(server)
        .post('/api/auth/refresh')
        .set('Cookie', [`refreshToken=${refreshToken}`])
        .expect(200);

      expect(response.body).toHaveProperty('accessToken');
      expect(response.body).toHaveProperty('refreshToken');
    });
  });

  describe('User Management Flow', () => {
    let userToken, adminToken, testUser, adminUser;

    beforeEach(async () => {
      // Create regular user with explicit isBanned value
      testUser = await User.create({
        name: 'Regular User',
        email: 'test_regular@example.com',
        password: 'password123',
        location: 'User City',
        isBanned: false
      });

      // Create admin user with explicit role and isBanned values
      adminUser = await User.create({
        name: 'Admin User',
        email: 'test_admin@example.com',
        password: 'password123',
        location: 'Admin City',
        role: 'admin',
        isBanned: false
      });

      // Login as regular user
      let response = await request(server)
        .post('/api/auth/login')
        .send({
          email: 'test_regular@example.com',
          password: 'password123'
        });
      userToken = response.body.accessToken;

      // Login as admin
      response = await request(server)
        .post('/api/auth/login')
        .send({
          email: 'test_admin@example.com',
          password: 'password123'
        });
      adminToken = response.body.accessToken;
    });

    it('should allow admin to ban and unban users', async () => {
      // Admin bans user
      let response = await request(server)
        .put(`/api/users/${testUser._id}/ban`)
        .set('Authorization', `Bearer ${adminToken}`)
        .expect(200);

      expect(response.body.message).toBe('User banned successfully');

      // Try to login as banned user
      response = await request(server)
        .post('/api/auth/login')
        .send({
          email: 'test_regular@example.com',
          password: 'password123'
        })
        .expect(403);

      expect(response.body.message).toBe('User is banned');

      // Admin unbans user
      response = await request(server)
        .put(`/api/users/${testUser._id}/unban`)
        .set('Authorization', `Bearer ${adminToken}`)
        .expect(200);

      expect(response.body.message).toBe('User unbanned successfully');

      // Banned user can now login
      response = await request(server)
        .post('/api/auth/login')
        .send({
          email: 'test_regular@example.com',
          password: 'password123'
        })
        .expect(200);
    });
  });
});