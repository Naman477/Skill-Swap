const autocannon = require('autocannon');
const mongoose = require('mongoose');
const User = require('../models/User');
const app = require('../server');

async function runLoadTest() {
  console.log('Starting load test setup...');
  
  // Connect to test database
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/skillswap_test', {
    useNewUrlParser: true,
    useUnifiedTopology: true
  });
  
  // Clear and create test users
  await User.deleteMany({});
  
  // Create test user for authentication
  const testUser = await User.create({
    name: 'Load Test User',
    email: 'loadtest@example.com',
    password: 'password123',
    location: 'Test City'
  });
  
  console.log('Test user created:', testUser.email);
  
  // Start server for load testing
  const server = app.listen(5004, () => {
    console.log('Test server running on port 5004');
    
    // Run load test
    const instance = autocannon({
      url: 'http://localhost:5004/api/users',
      connections: 10,
      pipelining: 1,
      duration: 10,
      headers: {
        'Authorization': 'Bearer test-token' // This would be a real token in practice
      }
    }, (err, results) => {
      if (err) {
        console.error('Load test error:', err);
      } else {
        console.log('Load test completed');
        console.log('Requests per second:', results.requests.average);
        console.log('Latency (ms):', results.latency.average);
        console.log('Throughput (bytes/sec):', results.throughput.average);
      }
      
      // Close server and database connection
      server.close();
      mongoose.connection.close();
    });
    
    // Log progress
    autocannon.track(instance, { 
      renderProgressBar: true,
      renderResultsTable: true
    });
  });
}

// Run the load test
runLoadTest().catch(console.error);