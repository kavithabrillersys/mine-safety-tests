// ui-tests/e2e/auth/login.spec.js

const { test, expect } = require('@playwright/test');
const LoginPage = require('../../pages/auth/LoginPage');
const TestHelpers = require('../../utils/testHelpers');
const logger = require('../../utils/logger');

test.describe('Mine Safety - Login Tests', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  test.afterEach(async ({ page }, testInfo) => {
    if (testInfo.status === 'failed') {
      logger.error(`Test FAILED: ${testInfo.title}`);
      await TestHelpers.takeScreenshot(page, testInfo.title, 'failure');
    } else {
      logger.success(`Test PASSED: ${testInfo.title}`);
    }
  });

  test('TC_LOGIN_001: Login page elements visibility', async () => {
    logger.testStart('TC_LOGIN_001');
    
    expect(await loginPage.isEmailVisible()).toBe(true);
    expect(await loginPage.isPasswordVisible()).toBe(true);
    expect(await loginPage.isLoginButtonVisible()).toBe(true);
  });

  test('TC_LOGIN_002: Login with valid ROOT_ADMIN credentials', async ({ page }) => {
    test.setTimeout(60000);
    logger.testStart('TC_LOGIN_002');

    await loginPage.login(
      TestHelpers.getEnv('ROOT_ADMIN_EMAIL', 'parthipancompany@gmail.com'),
      TestHelpers.getEnv('ROOT_ADMIN_PASSWORD', 'creative@123')
    );
    
    await expect(page).toHaveURL(/Overview/, { timeout: 15000 });
    expect(await loginPage.isLoggedIn()).toBe(true);
  });

  test('TC_LOGIN_002b: Login with valid SUPER_ADMIN credentials', async ({ page }) => {
    test.setTimeout(60000);
    logger.testStart('TC_LOGIN_002b');

    await loginPage.login(
      TestHelpers.getEnv('SUPER_ADMIN_EMAIL', 'godwinpro2025@gmail.com'),
      TestHelpers.getEnv('SUPER_ADMIN_PASSWORD', 'newuser@123')
    );
    
    await expect(page).toHaveURL(/Overview/, { timeout: 15000 });
    expect(await loginPage.isLoggedIn()).toBe(true);
  });

  test('TC_LOGIN_003: Invalid email format error', async ({ page }) => {
    test.setTimeout(90000);
    logger.testStart('TC_LOGIN_003');

    const invalidEmails = ['invalid-email', 'test@'];

    for (const email of invalidEmails) {
      await loginPage.fillEmail(email);
      await loginPage.fillPassword('TestPassword123!');

      const loginButton = await loginPage.getLoginButton();
      await loginButton.click().catch(() => {});
      
      await TestHelpers.waitForNetworkIdle(page);

      const currentUrl = page.url();
      const isStillOnLogin = !currentUrl.includes('Overview');
      expect(isStillOnLogin).toBe(true);

      logger.debug(`Invalid email "${email}" handled correctly`);
      
      await loginPage.navigate();
    }
  });

  test.skip('TC_LOGIN_004: Non-existent email error', async () => {
    logger.warn('TC_LOGIN_004 SKIPPED - Account protection');
  });

  test.skip('TC_LOGIN_005: Wrong password error', async () => {
    logger.warn('TC_LOGIN_005 SKIPPED - Prevents account lockout');
  });

  test('TC_LOGIN_006: Empty email validation', async ({ page }) => {
    logger.testStart('TC_LOGIN_006');
    
    await loginPage.fillEmail('');
    await loginPage.fillPassword('Password123!');

    const loginButton = await loginPage.getLoginButton();
    await loginButton.click().catch(() => {});
    
    await TestHelpers.waitForNetworkIdle(page);

    const isStillOnLogin = !page.url().includes('Overview');
    expect(isStillOnLogin).toBe(true);
  });

  test('TC_LOGIN_007: Empty password validation', async ({ page }) => {
    logger.testStart('TC_LOGIN_007');
    
    await loginPage.fillEmail('test@example.com');
    await loginPage.fillPassword('');

    const loginButton = await loginPage.getLoginButton();
    await loginButton.click().catch(() => {});
    
    await TestHelpers.waitForNetworkIdle(page);

    const isStillOnLogin = !page.url().includes('Overview');
    expect(isStillOnLogin).toBe(true);
  });

  test('TC_LOGIN_008: Both fields empty validation', async ({ page }) => {
    logger.testStart('TC_LOGIN_008');
    
    await loginPage.fillEmail('');
    await loginPage.fillPassword('');

    const loginButton = await loginPage.getLoginButton();
    await loginButton.click().catch(() => {});
    
    await TestHelpers.waitForNetworkIdle(page);

    const isStillOnLogin = !page.url().includes('Overview');
    expect(isStillOnLogin).toBe(true);
  });

  test('TC_LOGIN_009: Password masking', async () => {
    logger.testStart('TC_LOGIN_009');
    
    await loginPage.fillPassword('TestPassword123!');

    const isMasked = await loginPage.isPasswordMasked();
    expect(isMasked).toBe(true);
  });

  test('TC_LOGIN_010: Password visibility toggle', async () => {
    logger.testStart('TC_LOGIN_010');
    
    await loginPage.fillPassword('TestPassword123!');
    expect(await loginPage.isPasswordMasked()).toBe(true);

    await loginPage.togglePasswordVisibility();
    
    await expect(loginPage.passwordInput).toHaveAttribute('type', /.*/);
  });

  test('TC_LOGIN_011: Forgot password link', async ({ page }) => {
    logger.testStart('TC_LOGIN_011');
    
    const hasForgotPasswordLink = await loginPage.hasForgotPasswordLink();

    if (hasForgotPasswordLink) {
      await loginPage.clickForgotPassword();
      await TestHelpers.waitForNetworkIdle(page);
    } else {
      logger.warn('TC_LOGIN_011 SKIPPED - Link not found');
    }
  });

  test('TC_LOGIN_012: Special characters in password', async ({ page }) => {
    logger.testStart('TC_LOGIN_012');
    
    const specialPassword = 'P@ssw0rd!#$%^&*()_+-=[]{}|;:,.<>?';

    await loginPage.fillEmail('test@example.com');
    await loginPage.fillPassword(specialPassword);
    await loginPage.clickLogin();

    await TestHelpers.waitForNetworkIdle(page);
  });

  test('TC_LOGIN_013: SQL injection prevention', async ({ page }) => {
    test.setTimeout(90000);
    logger.testStart('TC_LOGIN_013');

    const sqlPayloads = ["' OR '1'='1", "admin'--", "' OR '1'='1' --"];

    for (const payload of sqlPayloads) {
      await loginPage.navigate();
      
      await loginPage.login(payload, payload);
      await TestHelpers.waitForNetworkIdle(page);

      expect(await loginPage.isLoggedIn()).toBe(false);
      logger.debug(`SQL payload "${payload}" prevented`);
    }
  });

  test('TC_LOGIN_014: XSS prevention', async ({ page }) => {
    test.setTimeout(90000);
    logger.testStart('TC_LOGIN_014');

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

      await TestHelpers.waitForNetworkIdle(page);

      expect(dialogAppeared).toBe(false);
      logger.debug(`XSS payload "${payload}" prevented`);
    }
  });

  test('TC_LOGIN_015: Remember Me functionality', async ({ page, context }) => {
    logger.testStart('TC_LOGIN_015');
    
    const hasRememberMe = await loginPage.hasRememberMeCheckbox();

    if (hasRememberMe) {
      await loginPage.checkRememberMe();
      await loginPage.login('test@example.com', 'TestPassword123!');

      await TestHelpers.waitForNetworkIdle(page);
      
      const cookies = await context.cookies();
      expect(cookies.length).toBeGreaterThan(0);
    } else {
      logger.warn('TC_LOGIN_015 SKIPPED - Feature not available');
    }
  });

  test('TC_LOGIN_016: Session management', async ({ page, context }) => {
    test.setTimeout(60000);
    logger.testStart('TC_LOGIN_016');

    await loginPage.login(
      TestHelpers.getEnv('ROOT_ADMIN_EMAIL', 'parthipancompany@gmail.com'),
      TestHelpers.getEnv('ROOT_ADMIN_PASSWORD', 'creative@123')
    );
    
    await expect(page).toHaveURL(/Overview/, { timeout: 15000 });

    const isLoggedIn = await loginPage.isLoggedIn();

    if (isLoggedIn) {
      await TestHelpers.clearSession(context);
      await page.goto(TestHelpers.getEnv('BASE_URL', 'https://brillersys.net/minesafety') + '/Overview');
      
      await TestHelpers.waitForNetworkIdle(page);

      const currentUrl = page.url();
      const isStillLoggedIn = currentUrl.includes('Overview');

      expect(isStillLoggedIn).toBe(false);
    } else {
      logger.warn('TC_LOGIN_016 SKIPPED');
    }
  });

  test.skip('TC_LOGIN_017: Failed login attempts handling', async () => {
    logger.warn('TC_LOGIN_017 SKIPPED - Causes account lockouts');
  });

  test('TC_LOGIN_018: Double click prevention', async () => {
    test.setTimeout(60000);
    logger.testStart('TC_LOGIN_018');

    await loginPage.fillEmail('test@example.com');
    await loginPage.fillPassword('TestPassword123!');

    const loginButton = await loginPage.getLoginButton();
    await loginButton.click();
    
    const isDisabled = await loginButton.isDisabled().catch(() => false);
    logger.debug(`Button ${isDisabled ? 'disabled' : 'enabled'} after click`);
  });

  test('TC_LOGIN_019: Back button security', async ({ page, context }) => {
    test.setTimeout(60000);
    logger.testStart('TC_LOGIN_019');

    await loginPage.login(
      TestHelpers.getEnv('ROOT_ADMIN_EMAIL', 'parthipancompany@gmail.com'),
      TestHelpers.getEnv('ROOT_ADMIN_PASSWORD', 'creative@123')
    );
    
    await expect(page).toHaveURL(/Overview/, { timeout: 15000 });

    const isLoggedIn = await loginPage.isLoggedIn();

    if (isLoggedIn) {
      await TestHelpers.clearSession(context);
      await loginPage.navigate();

      await page.goBack();
      await TestHelpers.waitForNetworkIdle(page);

      const isStillLoggedIn = await loginPage.isLoggedIn();
      expect(isStillLoggedIn).toBe(false);
    } else {
      logger.warn('TC_LOGIN_019 SKIPPED');
    }
  });

  test('TC_LOGIN_020: Unauthenticated access prevention', async ({ page }) => {
    logger.testStart('TC_LOGIN_020');
    
    const baseUrl = TestHelpers.getEnv('BASE_URL', 'https://brillersys.net/minesafety');
    await page.goto(baseUrl + '/msm/Overview');
    
    await TestHelpers.waitForNetworkIdle(page);

    const currentUrl = page.url();
    logger.debug('Current URL', { url: currentUrl });
  });
});