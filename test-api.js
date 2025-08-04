const http = require('http');

const BASE_URL = 'http://localhost:3000';

// Test cases
const testCases = [
  {
    name: 'Health Check',
    path: '/health',
    expectedStatus: 200
  },
  {
    name: 'Invalid ObjectId',
    path: '/users/invalid-id',
    expectedStatus: 400
  },
  {
    name: 'Non-existent User',
    path: '/users/507f1f77bcf86cd799439099',
    expectedStatus: 404
  }
];

function makeRequest(path) {
  return new Promise((resolve, reject) => {
    const req = http.request(`${BASE_URL}${path}`, (res) => {
      let data = '';
      res.on('data', (chunk) => {
        data += chunk;
      });
      res.on('end', () => {
        try {
          const jsonData = JSON.parse(data);
          resolve({ status: res.statusCode, data: jsonData });
        } catch (e) {
          resolve({ status: res.statusCode, data: data });
        }
      });
    });

    req.on('error', (err) => {
      reject(err);
    });

    req.end();
  });
}

async function runTests() {
  console.log('🧪 Testing Centivo User API...\n');

  for (const testCase of testCases) {
    try {
      console.log(`Testing: ${testCase.name}`);
      const result = await makeRequest(testCase.path);
      
      if (result.status === testCase.expectedStatus) {
        console.log(`✅ PASS - Status: ${result.status}`);
      } else {
        console.log(`❌ FAIL - Expected: ${testCase.expectedStatus}, Got: ${result.status}`);
      }
      
      console.log(`Response: ${JSON.stringify(result.data, null, 2)}\n`);
    } catch (error) {
      console.log(`❌ ERROR - ${testCase.name}: ${error.message}\n`);
    }
  }

  console.log('📝 Note: To test with valid user data, first insert sample data into MongoDB:');
  console.log('   - Use the sample data provided in README.md');
  console.log('   - Then test with: curl http://localhost:3000/users/507f1f77bcf86cd799439011');
}

// Check if server is running
makeRequest('/health')
  .then(() => {
    console.log('🚀 Server is running! Starting tests...\n');
    runTests();
  })
  .catch((error) => {
    console.log('❌ Server is not running. Please start the server first:');
    console.log('   npm start');
  }); 