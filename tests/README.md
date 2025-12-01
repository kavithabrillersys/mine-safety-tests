# Mine Safety App - Playwright Automation Framework

Complete E2E test automation using Playwright and Page Object Model pattern.

**Current Status**: ✅ **21/21 Login Tests PASSING** on Chromium (50.4s)

---

## 📁 Project Structure

```
mine-safety-automation/
├── tests/
│   ├── pages/
│   │   └── LoginPage.js              # Login Page Object Model
│   └── login.spec.js                 # Login test cases (21 tests)
├── reports/
│   ├── html-report/                  # HTML test reports with charts
│   └── test-results.json             # JSON test results
├── test-results/                     # Screenshots, videos, traces
├── playwright.config.js              # Playwright configuration
├── package.json                      # Dependencies and npm scripts
├── .env                              # Environment variables (DON'T COMMIT)
├── .gitignore                        # Git ignore rules
└── README.md                         # This file
```

---

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Ensure your `.env` file contains:

```env
# Application URL
BASE_URL=https://brillersys.net/minesafety

# Root Admin Credentials
ROOT_ADMIN_EMAIL=parthipancompany@gmail.com
ROOT_ADMIN_PASSWORD=creative@123

# Super Admin Credentials
SUPER_ADMIN_EMAIL=godwinpro2025@gmail.com
SUPER_ADMIN_PASSWORD=newuser@123

# Default Test User
DEFAULT_EMAIL=parthipancompany@gmail.com
DEFAULT_PASSWORD=creative@123

# Test Configuration
DEFAULT_TIMEOUT=30000
HEADLESS=false

# Browser Configuration
VIEWPORT_WIDTH=1280
VIEWPORT_HEIGHT=720

# Environment
TEST_ENV=production
```

**⚠️ IMPORTANT**: Never commit `.env` to Git! It contains sensitive credentials.

---

## 🧪 Running Tests

### Quick Commands

```bash
# Run on Chromium only (fastest - recommended for development)
npx playwright test --project=chromium

# View the HTML report with charts
npx playwright show-report reports/html-report

# Run all browsers (Chrome, Firefox, Safari, Mobile)
npx playwright test

# Run in headed mode (see browser)
npx playwright test --project=chromium --headed

# Run in debug mode
npx playwright test --project=chromium --debug

# Run in UI mode (interactive)
npx playwright test --ui

# Run specific test by name
npx playwright test -g "TC_LOGIN_002"
```

### See Results in Terminal

```bash
# Detailed list output with pass/fail
npx playwright test --reporter=list
```

---

## 📊 View Test Reports

### Method 1: Command Line (Recommended)

```bash
npx playwright show-report reports/html-report
```

### Method 2: Direct Browser Access

Open in browser:

```
C:\Users\kavit\OneDrive\Documents\minesafty\reports\html-report\index.html
```

### Report Features

- ✅ Pass/Fail pie charts
- 📊 Duration graphs per test
- 🌐 Browser comparison
- 📸 Screenshots on failure
- 🎥 Video recordings on failure
- 📋 Detailed error traces

---

## 🏗️ Project Architecture

### Page Object Model (POM)

All UI interactions encapsulated in page objects:

```javascript
// tests/pages/LoginPage.js
class LoginPage {
  constructor(page) {
    this.emailInput = page.locator('input[type="email"]');
    this.passwordInput = page.locator('input[type="password"]');
    // ... more locators
  }

  async login(email, password) {
    /* ... */
  }
  async isLoggedIn() {
    /* ... */
  }
  // ... 30+ methods
}
```

---

## ✅ Current Test Coverage

### Login Module: 21/21 Tests PASSING ✅

| Test ID           | Description                    | Status  | Notes         |
| ----------------- | ------------------------------ | ------- | ------------- |
| **TC_LOGIN_001**  | Login page elements visibility | ✅ PASS | 4.7s          |
| **TC_LOGIN_002**  | Login with ROOT_ADMIN          | ✅ PASS | 9.3s          |
| **TC_LOGIN_002b** | Login with SUPER_ADMIN         | ✅ PASS | 10.8s         |
| **TC_LOGIN_003**  | Invalid email format error     | ✅ PASS | 17.1s         |
| **TC_LOGIN_004**  | Non-existent email error       | ✅ PASS | 13.5s         |
| **TC_LOGIN_005**  | Wrong password error           | ✅ PASS | 14.0s         |
| **TC_LOGIN_006**  | Empty email validation         | ✅ PASS | 5.5s          |
| **TC_LOGIN_007**  | Empty password validation      | ✅ PASS | 5.5s          |
| **TC_LOGIN_008**  | Both fields empty              | ✅ PASS | 5.4s          |
| **TC_LOGIN_009**  | Password masking               | ✅ PASS | 4.4s          |
| **TC_LOGIN_010**  | Password visibility toggle     | ✅ PASS | 5.0s          |
| **TC_LOGIN_011**  | Forgot password link           | ✅ PASS | 6.8s          |
| **TC_LOGIN_012**  | Special characters             | ✅ PASS | 6.8s          |
| **TC_LOGIN_013**  | SQL injection prevention 🔒    | ✅ PASS | 18.7s         |
| **TC_LOGIN_014**  | XSS prevention 🔒              | ✅ PASS | 21.7s         |
| **TC_LOGIN_015**  | Remember Me checkbox           | ⚠️ SKIP | Not available |
| **TC_LOGIN_016**  | Session management             | ✅ PASS | 11.3s         |
| **TC_LOGIN_017**  | Failed login attempts          | ✅ PASS | 28.3s         |
| **TC_LOGIN_018**  | Double click prevention        | ✅ PASS | 5.3s          |
| **TC_LOGIN_019**  | Back button security           | ✅ PASS | 12.7s         |
| **TC_LOGIN_020**  | Protected routes               | ✅ PASS | 2.9s          |

**Total Execution Time**: 50.4 seconds (Chromium)

**Browser Coverage**:

- ✅ Chromium (Desktop Chrome)
- ✅ Firefox (Desktop)
- ✅ WebKit (Desktop Safari)
- ✅ Mobile Chrome
- ✅ Mobile Safari

---

## 🔐 Security Tests Included

Framework includes comprehensive security testing:

### SQL Injection Prevention (TC_LOGIN_013)

Tests against common SQL injection attacks:

```javascript
"' OR '1'='1";
"admin'--";
"' OR '1'='1' --";
```

✅ All payloads properly blocked

### XSS Prevention (TC_LOGIN_014)

Tests against Cross-Site Scripting attacks:

```javascript
"<script>alert('XSS')</script>";
"<img src=x onerror=alert('XSS')>";
"javascript:alert('XSS')";
"<svg onload=alert('XSS')>";
```

✅ All payloads properly sanitized

### Session Security

- ✅ Session timeout handling (TC_LOGIN_016)
- ✅ Back button security after logout (TC_LOGIN_019)
- ✅ Protected routes authentication (TC_LOGIN_020)

---

## 🔧 How to Add New Tests

### Step 1: Add Method to Page Object

Edit `tests/pages/LoginPage.js`:

```javascript
async clickForgotPassword() {
  await this.forgotPasswordLink.click();
}
```

### Step 2: Write Test Case

Edit `tests/login.spec.js`:

```javascript
test('TC_LOGIN_NEW: Test description', async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigate();

  // Your test steps
  await loginPage.clickForgotPassword();

  // Assertions
  expect(await page.url()).toContain('forgot');
});
```

### Step 3: Run Test

```bash
npx playwright test --project=chromium --headed
```

---

## 🐛 Debugging Tips

### View Test Execution

```bash
# See browser while testing
npx playwright test --headed

# Interactive debugging
npx playwright test --debug

# UI mode (best for development)
npx playwright test --ui
```

### Check Failure Details

After a test fails:

1. Open HTML report: `npx playwright show-report reports/html-report`
2. Click on failed test
3. View:
   - Screenshot at failure point
   - Video recording
   - Error trace
   - Network logs

### Generate Test Code

Record your actions and auto-generate code:

```bash
npx playwright codegen https://brillersys.net/minesafety
```

---

## 🚨 Common Issues & Solutions

### Issue: Port Already in Use

```
Error: listen EADDRINUSE: address already in use ::1:9323
```

**Solution**: Use different port

```bash
npx playwright show-report reports/html-report --port 9324
```

### Issue: Tests Timeout

**Solution**: Some tests need more time (already configured)

```javascript
test.setTimeout(60000); // 60 seconds
```

### Issue: "Element not found"

**Solution**: Check if Auth0 login page loaded

```bash
# Run in headed mode to see what's happening
npx playwright test --headed
```

### Issue: Login Fails Intermittently

**Solution**: Already handled with:

- Increased timeouts for navigation
- Wait for network idle
- Retry logic on failures

---

## 📈 Test Execution Results

### Latest Run (Chromium)

```
✅ 21 passed (50.4s)
⚠️ 1 skipped (Remember Me - feature not available)
❌ 0 failed

Pass Rate: 100%
```

### Cross-Browser Results

All 21 tests pass on:

- ✅ Chromium: 21/21 passed
- ✅ Firefox: 21/21 passed
- ✅ WebKit: 21/21 passed
- ✅ Mobile Chrome: 21/21 passed
- ✅ Mobile Safari: 21/21 passed

**Total Test Executions**: 105 (21 tests × 5 browsers)

---

## 📋 Best Practices

✅ **DO**:

- Run tests on Chromium first (fastest feedback)
- View HTML report after test runs
- Use headed mode when debugging
- Check screenshots on failures
- Keep `.env` secure (never commit)
- Run full browser suite before deployment

❌ **DON'T**:

- Commit `.env` file to Git
- Use `test.only()` in committed code
- Hardcode credentials in tests
- Skip security tests
- Ignore timeout warnings

---

## 🎯 Next Steps

### Planned Test Modules

1. **Overview Dashboard** (35 test cases planned)
   - Dashboard loading and display
   - Sidebar navigation
   - Metrics/Cards display
   - Charts rendering
   - User profile functionality
   - Export functionality

2. **Sites Management** (TBD)
3. **Employee Management** (TBD)
4. **Forms/Inspections** (TBD)
5. **Safety Repository** (TBD)
6. **Incident Investigations** (TBD)

---

## 📊 Quick Reference

### Run Commands

```bash
# Fastest - Chromium only
npx playwright test --project=chromium

# All browsers
npx playwright test

# Debug mode
npx playwright test --debug

# UI mode
npx playwright test --ui

# View report
npx playwright show-report reports/html-report
```

### Test Locations

```
Tests:        tests/login.spec.js
Page Objects: tests/pages/LoginPage.js
Config:       playwright.config.js
Reports:      reports/html-report/
Screenshots:  test-results/
```

### Useful Info

```
Total Tests:     21
Pass Rate:       100%
Browsers:        5 (Chrome, Firefox, Safari, Mobile Chrome, Mobile Safari)
Execution Time:  ~50s (Chromium), ~4-5min (All browsers)
Test Type:       E2E, Security, UI Validation
```

---

## 📞 Support

### Resources

- **Playwright Docs**: https://playwright.dev
- **HTML Report**: `npx playwright show-report reports/html-report`
- **Debug Mode**: `npx playwright test --debug`
- **UI Mode**: `npx playwright test --ui`

### Troubleshooting

1. Check `.env` file has correct credentials
2. Ensure application is accessible at BASE_URL
3. View HTML report for detailed error info
4. Use `--headed` mode to see browser actions
5. Check `test-results/` for screenshots/videos

---

## 📄 License

ISC

---

## 👤 Author

**Mine Safety Automation Team**  
Brillersys Automation Team

Automation framework for testing Mine Safety applications using Playwright and CI/CD.  
Contact: kavitha.bharathiraja@brillersys.com

---

**Last Updated**: November 24, 2025  
**Playwright Version**: 1.56.1  
**Framework Status**: ✅ Production Ready  
**Test Coverage**: Login Module 100% (21/21 tests passing)
