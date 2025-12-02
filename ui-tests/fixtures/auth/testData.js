// tests/fixtures/testData.js
// ⚠️ NEVER put real credentials here - use .env instead!

module.exports = {
  // Valid credentials from environment variables
  validUsers: {
    rootAdmin: {
      email: process.env.ROOT_ADMIN_EMAIL,
      password: process.env.ROOT_ADMIN_PASSWORD,
      role: 'Root Admin',
    },
    superAdmin: {
      email: process.env.SUPER_ADMIN_EMAIL,
      password: process.env.SUPER_ADMIN_PASSWORD,
      role: 'Super Admin',
    },
  },

  // Application URLs
  urls: {
    baseUrl: process.env.BASE_URL || 'https://brillersys.net/minesafety',
    loginUrl: process.env.BASE_URL || 'https://brillersys.net/minesafety',
    overviewUrl: `${process.env.BASE_URL || 'https://brillersys.net/minesafety'}/msm/Overview`,
  },

  // Invalid test data (safe to keep here - these are fake)
  invalidEmails: [
    'invalid@',
    'invalidemail',
    'test',
    'user@',
    '@example.com',
    'user@@example.com',
    'user name@test.com',
    '',
  ],

  invalidPasswords: ['', '123', 'short', 'nospecialchar123', 'wrongpassword'],

  // Security test payloads (safe - these are test vectors)
  sqlInjectionPayloads: [
    "' OR '1'='1",
    "1' OR '1'='1",
    "admin'--",
    "' OR 1=1--",
    "' UNION SELECT NULL--",
  ],

  xssPayloads: [
    '<script>alert("XSS")</script>',
    '<img src=x onerror=alert("XSS")>',
    'javascript:alert("XSS")',
    '<svg onload=alert("XSS")>',
  ],

  // Non-existent accounts for testing (fake emails - safe)
  nonExistentUsers: [
    {
      email: 'nonexistent_test_user@example.com',
      password: 'Test@123',
    },
    {
      email: 'fake_user_12345@example.com',
      password: 'Fake@123',
    },
  ],

  // Expected error messages
  expectedErrors: {
    invalidEmail: 'Please enter a valid email address',
    invalidCredentials: 'Invalid email or password',
    accountNotFound: 'Account not found',
    emailRequired: 'Email is required',
    passwordRequired: 'Password is required',
    accountLocked: 'Account locked due to multiple failed attempts',
    sessionExpired: 'Session expired, please login again',
  },

  // Test timeouts
  timeouts: {
    short: 3000,
    medium: 5000,
    long: 10000,
    navigation: 15000,
  },
};
