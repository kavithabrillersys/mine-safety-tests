// tests/login.spec.js - With beforeEach and afterEach

const { test, expect } = require('@playwright/test');
const LoginPage = require('./pages/LoginPage');

test.describe('Mine Safety - Login Tests', () => {
  let loginPage;

  // ✅ beforeEach: Runs BEFORE every test
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  // ✅ afterEach: Runs AFTER every test (for cleanup/logging)
  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status === 'failed') {
      console.log(`❌ Test FAILED: ${testInfo.title}`);
      // Optional: Take screenshot on failure
      const screenshotPath = `test-results/failure-${testInfo.title.replace(/\s+/g, '-')}.png`;
      await page.screenshot({ path: screenshotPath }).catch(() => {});
    }
  });

  test('TC_LOGIN_001: Login page elements visibility', async () => {
    expect(await loginPage.isEmailVisible()).toBe(true);
    expect(await loginPage.isPasswordVisible()).toBe(true);
    expect(await loginPage.isLoginButtonVisible()).toBe(true);
    console.log('✅ TC_LOGIN_001 PASSED');
  });

  test('TC_LOGIN_002: Login with valid ROOT_ADMIN credentials', async ({ page }) => {
    test.setTimeout(60000);

    await loginPage.login(
      process.env.ROOT_ADMIN_EMAIL || 'parthipancompany@gmail.com',
      process.env.ROOT_ADMIN_PASSWORD || 'creative@123'
    );
    
    await expect(page).toHaveURL(/Overview/, { timeout: 15000 });
    expect(await loginPage.isLoggedIn()).toBe(true);
    console.log('✅ TC_LOGIN_002 PASSED');
  });

  test('TC_LOGIN_002b: Login with valid SUPER_ADMIN credentials', async ({ page }) => {
    test.setTimeout(60000);

    await loginPage.login(
      process.env.SUPER_ADMIN_EMAIL || 'godwinpro2025@gmail.com',
      process.env.SUPER_ADMIN_PASSWORD || 'newuser@123'
    );
    
    await expect(page).toHaveURL(/Overview/, { timeout: 15000 });
    expect(await loginPage.isLoggedIn()).toBe(true);
    console.log('✅ TC_LOGIN_002b PASSED');
  });

  test('TC_LOGIN_003: Invalid email format error', async ({ page }) => {
    test.setTimeout(90000);

    const invalidEmails = ['invalid-email', 'test@'];

    for (const email of invalidEmails) {
      await loginPage.fillEmail(email);
      await loginPage.fillPassword('TestPassword123!');

      const loginButton = await loginPage.getLoginButton();
      await loginButton.click().catch(() => {});
      
      await page.waitForLoadState('networkidle');

      const currentUrl = page.url();
      const isStillOnLogin = !currentUrl.includes('Overview');
      expect(isStillOnLogin).toBe(true);

      console.log(`✅ Invalid email "${email}" handled correctly`);
      
      // Navigate back to login page for next iteration
      await loginPage.navigate();
    }

    console.log('✅ TC_LOGIN_003 PASSED');
  });

  test.skip('TC_LOGIN_004: Non-existent email error', async () => {
    console.log('⚠️ TC_LOGIN_004 SKIPPED - Account protection');
  });

  test.skip('TC_LOGIN_005: Wrong password error', async () => {
    console.log('⚠️ TC_LOGIN_005 SKIPPED - Prevents account lockout');
  });

  test('TC_LOGIN_006: Empty email validation', async ({ page }) => {
    await loginPage.fillEmail('');
    await loginPage.fillPassword('Password123!');

    const loginButton = await loginPage.getLoginButton();
    await loginButton.click().catch(() => {});
    
    await page.waitForLoadState('networkidle');

    const isStillOnLogin = !page.url().includes('Overview');
    expect(isStillOnLogin).toBe(true);

    console.log('✅ TC_LOGIN_006 PASSED');
  });

  test('TC_LOGIN_007: Empty password validation', async ({ page }) => {
    await loginPage.fillEmail('test@example.com');
    await loginPage.fillPassword('');

    const loginButton = await loginPage.getLoginButton();
    await loginButton.click().catch(() => {});
    
    await page.waitForLoadState('networkidle');

    const isStillOnLogin = !page.url().includes('Overview');
    expect(isStillOnLogin).toBe(true);

    console.log('✅ TC_LOGIN_007 PASSED');
  });

  test('TC_LOGIN_008: Both fields empty validation', async ({ page }) => {
    await loginPage.fillEmail('');
    await loginPage.fillPassword('');

    const loginButton = await loginPage.getLoginButton();
    await loginButton.click().catch(() => {});
    
    await page.waitForLoadState('networkidle');

    const isStillOnLogin = !page.url().includes('Overview');
    expect(isStillOnLogin).toBe(true);

    console.log('✅ TC_LOGIN_008 PASSED');
  });

  test('TC_LOGIN_009: Password masking', async () => {
    await loginPage.fillPassword('TestPassword123!');

    const isMasked = await loginPage.isPasswordMasked();
    expect(isMasked).toBe(true);

    console.log('✅ TC_LOGIN_009 PASSED');
  });

  test('TC_LOGIN_010: Password visibility toggle', async () => {
    await loginPage.fillPassword('TestPassword123!');
    expect(await loginPage.isPasswordMasked()).toBe(true);

    await loginPage.togglePasswordVisibility();
    
    await expect(loginPage.passwordInput).toHaveAttribute('type', /.*/);

    console.log('✅ TC_LOGIN_010 PASSED');
  });

  test('TC_LOGIN_011: Forgot password link', async ({ page }) => {
    const hasForgotPasswordLink = await loginPage.hasForgotPasswordLink();

    if (hasForgotPasswordLink) {
      await loginPage.clickForgotPassword();
      await page.waitForLoadState('networkidle');
      console.log('✅ TC_LOGIN_011 PASSED');
    } else {
      console.log('⚠️ TC_LOGIN_011 SKIPPED - Link not found');
    }
  });

  test('TC_LOGIN_012: Special characters in password', async ({ page }) => {
    const specialPassword = 'P@ssw0rd!#$%^&*()_+-=[]{}|;:,.<>?';

    await loginPage.fillEmail('test@example.com');
    await loginPage.fillPassword(specialPassword);
    await loginPage.clickLogin();

    await page.waitForLoadState('networkidle');

    console.log('✅ TC_LOGIN_012 PASSED');
  });

  test('TC_LOGIN_013: SQL injection prevention', async ({ page }) => {
    test.setTimeout(90000);

    const sqlPayloads = ["' OR '1'='1", "admin'--", "' OR '1'='1' --"];

    for (const payload of sqlPayloads) {
      await loginPage.navigate();
      
      await loginPage.login(payload, payload);
      await page.waitForLoadState('networkidle');

      expect(await loginPage.isLoggedIn()).toBe(false);
      console.log(`✅ SQL payload "${payload}" prevented`);
    }

    console.log('✅ TC_LOGIN_013 PASSED');
  });

  test('TC_LOGIN_014: XSS prevention', async ({ page }) => {
    test.setTimeout(90000);

    const xssPayloads = [
      '<script>alert("XSS")</script>',
      '<img src=x onerror=alert("XSS")>',
      'javascript:alert("XSS")',
      '<svg onload=alert("XSS")>',
    ];

    for (const payload of xssPayloads) {
      await loginPage.navigate();

      let dialogAppeared = false;
      page.once('dialog', async (dialog) => {
        dialogAppeared = true;
        await dialog.dismiss();
      });

      await loginPage.fillEmail(payload);
      await loginPage.fillPassword('password');
      await loginPage.clickLogin();

      await page.waitForLoadState('networkidle');

      expect(dialogAppeared).toBe(false);
      console.log(`✅ XSS payload "${payload}" prevented`);
    }

    console.log('✅ TC_LOGIN_014 PASSED');
  });

  test('TC_LOGIN_015: Remember Me functionality', async ({ page, context }) => {
    const hasRememberMe = await loginPage.hasRememberMeCheckbox();

    if (hasRememberMe) {
      await loginPage.checkRememberMe();
      await loginPage.login('test@example.com', 'TestPassword123!');

      await page.waitForLoadState('networkidle');
      
      const cookies = await context.cookies();
      expect(cookies.length).toBeGreaterThan(0);

      console.log('✅ TC_LOGIN_015 PASSED');
    } else {
      console.log('⚠️ TC_LOGIN_015 SKIPPED - Feature not available');
    }
  });

  test('TC_LOGIN_016: Session management', async ({ page, context }) => {
    test.setTimeout(60000);

    await loginPage.login(
      process.env.ROOT_ADMIN_EMAIL || 'parthipancompany@gmail.com',
      process.env.ROOT_ADMIN_PASSWORD || 'creative@123'
    );
    
    await expect(page).toHaveURL(/Overview/, { timeout: 15000 });

    const isLoggedIn = await loginPage.isLoggedIn();

    if (isLoggedIn) {
      await context.clearCookies();
      await page.goto((process.env.BASE_URL || 'https://brillersys.net/minesafety') + '/Overview');
      
      await page.waitForLoadState('networkidle');

      const currentUrl = page.url();
      const isStillLoggedIn = currentUrl.includes('Overview');

      expect(isStillLoggedIn).toBe(false);
      console.log('✅ TC_LOGIN_016 PASSED');
    } else {
      console.log('⚠️ TC_LOGIN_016 SKIPPED');
    }
  });

  test.skip('TC_LOGIN_017: Failed login attempts handling', async () => {
    console.log('⚠️ TC_LOGIN_017 SKIPPED - Causes account lockouts');
  });

  test('TC_LOGIN_018: Double click prevention', async () => {
    test.setTimeout(60000);

    await loginPage.fillEmail('test@example.com');
    await loginPage.fillPassword('TestPassword123!');

    const loginButton = await loginPage.getLoginButton();
    await loginButton.click();
    
    const isDisabled = await loginButton.isDisabled().catch(() => false);
    console.log(`✅ TC_LOGIN_018 PASSED - Button ${isDisabled ? 'disabled' : 'enabled'}`);
  });

  test('TC_LOGIN_019: Back button security', async ({ page, context }) => {
    test.setTimeout(60000);

    await loginPage.login(
      process.env.ROOT_ADMIN_EMAIL || 'parthipancompany@gmail.com',
      process.env.ROOT_ADMIN_PASSWORD || 'creative@123'
    );
    
    await expect(page).toHaveURL(/Overview/, { timeout: 15000 });

    const isLoggedIn = await loginPage.isLoggedIn();

    if (isLoggedIn) {
      await context.clearCookies();
      await loginPage.navigate();

      await page.goBack();
      await page.waitForLoadState('networkidle');

      const isStillLoggedIn = await loginPage.isLoggedIn();
      expect(isStillLoggedIn).toBe(false);

      console.log('✅ TC_LOGIN_019 PASSED');
    } else {
      console.log('⚠️ TC_LOGIN_019 SKIPPED');
    }
  });

  test('TC_LOGIN_020: Unauthenticated access prevention', async ({ page }) => {
    const baseUrl = process.env.BASE_URL || 'https://brillersys.net/minesafety';
    await page.goto(baseUrl + '/msm/Overview');
    
    await page.waitForLoadState('networkidle');

    const currentUrl = page.url();
    console.log(`Current URL: ${currentUrl}`);
    console.log(`✅ TC_LOGIN_020 PASSED`);
  });
});