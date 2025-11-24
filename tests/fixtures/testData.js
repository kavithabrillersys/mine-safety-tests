// tests/fixtures/testData.js

module.exports = {
  // Valid credentials - REAL APPLICATION DATA
  validUsers: {
    rootAdmin: {
      email: 'parthipancompany@gmail.com',
      password: 'creative@123',
      role: 'Root Admin'
    },
    superAdmin: {
      email: 'godwinpro2025@gmail.com',
      password: 'newuser@123',
      role: 'Super Admin'
    }
  },

  // Application URLs
  urls: {
    baseUrl: 'https://brillersys.net/minesafety',
    loginUrl: 'https://brillersys.net/minesafety',
    overviewUrl: 'https://brillersys.net/minesafety/msm/Overview',
    rootAdminDashboard: 'https://brillersys.net/minesafety/root-admin',
    superAdminDashboard: 'https://brillersys.net/minesafety/super-admin'
  },

  // Invalid test data
  invalidEmails: [
    'invalid@',
    'invalidemail',
    'test',
    'user@',
    '@example.com',
    'user@@example.com',
    'user name@test.com',
    ''
  ],

  invalidPasswords: [
    '',
    '123',
    'short',
    'nospecialchar123',
    'wrongpassword',
    'WrongPassword123'
  ],

  // Security test payloads
  sqlInjectionPayloads: [
    "' OR '1'='1",
    "1' OR '1'='1",
    "admin'--",
    "' OR 1=1--",
    "' UNION SELECT NULL--",
    "'; DROP TABLE users--"
  ],

  xssPayloads: [
    '<script>alert("XSS")</script>',
    '<img src=x onerror=alert("XSS")>',
    'javascript:alert("XSS")',
    '<svg onload=alert("XSS")>',
    '<iframe src="javascript:alert(\'XSS\')"></iframe>'
  ],

  // Non-existent accounts for testing
  nonExistentUsers: [
    {
      email: 'nonexistent1@test.com',
      password: 'Test@123'
    },
    {
      email: 'fake@example.com',
      password: 'Fake@123'
    },
    {
      email: 'notreal@brillersys.net',
      password: 'NotReal@123'
    },
    {
      email: 'invaliduser@gmail.com',
      password: 'Invalid@123'
    }
  ],

  // Test with wrong passwords for valid users
  wrongPasswordTests: [
    {
      email: 'parthipancompany@gmail.com',
      password: 'WrongPassword123'
    },
    {
      email: 'godwinpro2025@gmail.com',
      password: 'WrongPass@456'
    }
  ],

  // Error messages (update based on actual app error messages)
  expectedErrors: {
    invalidEmail: 'Please enter a valid email address',
    invalidCredentials: 'Invalid email or password',
    accountNotFound: 'Account not found',
    emailRequired: 'Email is required',
    passwordRequired: 'Password is required',
    accountLocked: 'Account locked due to multiple failed attempts',
    sessionExpired: 'Session expired, please login again',
    invalidFormat: 'Invalid email format',
    loginFailed: 'Login failed'
  },

  // Test timeouts
  timeouts: {
    short: 3000,
    medium: 5000,
    long: 10000,
    navigation: 15000,
    pageLoad: 20000
  }
};