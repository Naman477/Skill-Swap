# Testing Documentation

This document provides detailed information about the testing strategies and procedures for the Skill Swap Platform.

## Test Structure

```
server/
├── tests/
│   ├── authController.test.js     # Authentication controller tests
│   ├── userController.test.js     # User controller tests
│   └── integration.test.js        # Integration tests
├── scripts/
│   └── loadTest.js                # Load testing script
└── jest.config.js                 # Jest configuration
```

## Unit Testing

### Framework
We use Jest as our testing framework with Supertest for HTTP assertions.

### Running Tests
```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Test Categories

#### Authentication Tests
- User registration with valid and invalid data
- User login with correct and incorrect credentials
- Token refresh functionality
- User logout

#### User Management Tests
- Retrieving public users
- Searching users by skill
- Accessing user profiles
- Admin user banning/unbanning

### Writing Unit Tests
Tests should follow the AAA pattern (Arrange, Act, Assert):

```javascript
describe('Auth Controller', () => {
  beforeEach(async () => {
    // Arrange - Set up test data
    await User.deleteMany({});
  });

  it('should register a new user successfully', async () => {
    // Arrange
    const userData = {
      name: 'Test User',
      email: 'test@example.com',
      password: 'password123'
    };

    // Act
    const response = await request(server)
      .post('/api/auth/register')
      .send(userData)
      .expect(201);

    // Assert
    expect(response.body).toHaveProperty('_id');
    expect(response.body.name).toBe(userData.name);
  });
});
```

## Integration Testing

Integration tests verify that multiple components work together correctly.

### Authentication Flow
1. User registration
2. User login
3. Access protected routes
4. Update profile
5. Logout

### Admin Functionality
1. Admin user creation
2. User banning
3. User unbanning

### Running Integration Tests
```bash
npm test
```

## Load Testing

### Framework
We use Autocannon for load testing HTTP endpoints.

### Running Load Tests
```bash
npm run loadtest
```

### Load Test Configuration
- **Connections**: 50 concurrent connections
- **Duration**: 30 seconds
- **Pipelining**: 10 requests per connection

### Load Test Metrics
- Requests per second
- Latency (mean, max, min)
- Throughput (bytes/second)
- Error rate

## Module Testing

Individual modules can be tested in isolation:

```bash
# Test authentication controller only
npx jest tests/authController.test.js

# Test with coverage
npx jest tests/authController.test.js --coverage
```

## Continuous Integration

### Test Automation
Tests are automatically run on:
- Every pull request
- Before merging to main branch
- Daily scheduled runs

### Test Reports
Coverage reports are generated and stored:
- Line coverage percentage
- Function coverage percentage
- Branch coverage percentage

## Debugging and Logging

### Error Log Files
All errors are logged to timestamped files:
```
server/logs/
├── 2023-05-01.log
├── 2023-05-02.log
└── error-2023-05-01.log
```

### Log Format
```
2023-05-01 14:30:25 [ERROR] Registration failed { error: "User already exists", email: "test@example.com" }
```

### Log Levels
1. **ERROR**: Critical errors that prevent normal operation
2. **WARN**: Potentially harmful situations
3. **INFO**: General information about system operation
4. **DEBUG**: Detailed information for debugging

## Test Data Management

### Test Database
Tests use a separate MongoDB database:
```
MONGODB_URI=mongodb://localhost:27017/skillswap_test
```

### Data Cleanup
- Database is cleared before each test
- Test users are created as needed
- No test data persists between test runs

## Performance Benchmarks

### Target Metrics
- API response time: < 200ms for 95% of requests
- Database queries: < 50ms average
- Authentication: < 100ms

### Monitoring
- Response time tracking
- Error rate monitoring
- Resource utilization

## Best Practices

### Test Design
- Tests should be independent and isolated
- Use descriptive test names
- Follow the AAA pattern
- Test both positive and negative cases

### Code Coverage
- Target: 80% code coverage
- Critical paths: 100% coverage
- Edge cases: Comprehensive testing

### Test Maintenance
- Update tests when functionality changes
- Remove obsolete tests
- Refactor tests for clarity

## Troubleshooting

### Common Issues

#### Tests Failing Due to Database
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Ensure MongoDB is running locally or update the test database URI.

#### Authentication Errors in Tests
```
401 Unauthorized
```
**Solution**: Verify JWT tokens are correctly generated and passed in requests.

### Debugging Tips
1. Use `console.log` temporarily in tests
2. Run individual test files to isolate issues
3. Check log files for detailed error information
4. Use debugger statements for complex issues

## Future Improvements

### Planned Enhancements
- Automated performance regression testing
- Security testing integration
- Browser-based end-to-end testing
- Load testing with more realistic scenarios

### Monitoring Integration
- Real-time test result dashboards
- Performance trend analysis
- Automated alerting for test failures