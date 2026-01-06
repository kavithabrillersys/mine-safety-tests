import { test, expect } from '@playwright/test';
import LoginPage from '../../pages/auth/LoginPage';
import TestHelpers from '../../../utils/testHelpers';

test.describe('Login – Super Admin', () => {
  let login: LoginPage;

  test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    await login.navigate();
  });

  test('TC_LOGIN_001: Login page elements visible', async () => {
    await expect(login.emailInput).toBeVisible();
    await expect(login.passwordInput).toBeVisible();
    await expect(login.loginButton).toBeVisible();
  });

  test('TC_LOGIN_002: Valid SUPER ADMIN login', async () => {
    await login.loginSuccess(
      TestHelpers.getEnv('SUPER_ADMIN_EMAIL'),
      TestHelpers.getEnv('SUPER_ADMIN_PASSWORD')
    );
    expect(await login.isOnDashboard()).toBe(true);
  });

  test('TC_LOGIN_003: Invalid email format', async () => {
    await login.attemptLogin('invalid-email', 'Test@123');
    expect(await login.isOnDashboard()).toBe(false);
    expect(await login.hasError()).toBe(true);
  });

  test('TC_LOGIN_004: Empty email', async () => {
    await login.attemptLogin('', 'Password123!');
    expect(await login.isOnDashboard()).toBe(false);
  });

  test('TC_LOGIN_005: Empty password', async () => {
    await login.attemptLogin('test@example.com', '');
    expect(await login.isOnDashboard()).toBe(false);
  });

  test('TC_LOGIN_006: Both fields empty', async () => {
    await login.attemptLogin('', '');
    expect(await login.isOnDashboard()).toBe(false);
  });

  test('TC_LOGIN_007: Forgot password flow (Auth0)', async ({ page }) => {
  await login.enterEmail(TestHelpers.getEnv('SUPER_ADMIN_EMAIL'));
  await login.clickForgotPassword();
  await login.clickResetSend();

  // ✅ Correct way to locate confirmation text
  const confirmationText = page.getByText(/email|reset|sent/i);
  await expect(confirmationText.first()).toBeVisible({ timeout: 10000 });
});


  test('TC_LOGIN_008: SQL injection prevention', async () => {
    const payloads = ["' OR '1'='1", "admin'--"];
    for (const payload of payloads) {
      await login.navigate();
      await login.attemptLogin(payload, payload);
      expect(await login.isOnDashboard()).toBe(false);
    }
  });

  test('TC_LOGIN_009: XSS prevention', async ({ page }) => {
    let alertTriggered = false;
    page.on('dialog', () => (alertTriggered = true));
    await login.attemptLogin('<script>alert(1)</script>', 'password');
    expect(alertTriggered).toBe(false);
  });
});
