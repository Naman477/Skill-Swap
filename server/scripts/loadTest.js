const autocannon = require('autocannon');
const http = require('http');

// Configuration
const BASE_URL = 'http://localhost:5000';
const DURATION = 60; // seconds
const CONNECTIONS = 100;
const PIPELINING = 10;

// Simple load test function for a single endpoint
async function runLoadTest() {
  console.log('Starting comprehensive load test...\n');
  
  // Test 1: Public users endpoint (no auth required)
  console.log('=== Test 1: Public Users Endpoint ===');
  await runTest('/api/users', 'GET');
  
  // Test 2: User search endpoint (no auth required)
  console.log('=== Test 2: User Search Endpoint ===');
  await runTest('/api/users/search?skill=javascript', 'GET');
  
  // Test 3: Registration endpoint (POST)
  console.log('=== Test 3: User Registration Endpoint ===');
  await runTest('/api/auth/register', 'POST', {
    name: 'Load Test User',
    email: `test${Date.now()}@example.com`,
    password: 'password123',
    location: 'Test City'
  });
  
  console.log('Load testing completed.');
}

// Run a single test
function runTest(path, method, body = null) {
  return new Promise((resolve) => {
    const options = {
      url: BASE_URL + path,
      connections: CONNECTIONS,
      pipelining: PIPELINING,
      duration: DURATION,
      method: method
    };
    
    if (body) {
      options.headers = {
        'Content-Type': 'application/json'
      };
      options.body = JSON.stringify(body);
    }
    
    const instance = autocannon(options, (err, results) => {
      if (err) {
        console.error('Load test error:', err);
      } else {
        console.log('Requests per second:', results.requests.average.toFixed(2));
        console.log('Mean latency (ms):', results.latency.average.toFixed(2));
        console.log('Total requests:', results.requests.total);
        console.log('Total errors:', results.errors);
        console.log('Throughput (bytes/sec):', results.throughput.average.toFixed(2));
        console.log('');
      }
      resolve();
    });
    
    // Show progress
    autocannon.track(instance, { 
      renderProgressBar: true,
      renderResultsTable: true
    });
  });
}

// Run if called directly
if (require.main === module) {
  runLoadTest();
}

module.exports = runLoadTest;