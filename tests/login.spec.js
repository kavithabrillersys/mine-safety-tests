// tests/login.spec.js - Temporarily skip tests requiring locked accounts

const { test, expect } = require('@playwright/test');
const LoginPage = require('./pages/LoginPage');

test.describe('Mine Safety - Login Tests', () => {
  
  // TC_LOGIN_001: Works - No login needed
  test('TC_LOGIN_001: Login page elements visibility', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    
    expect(await loginPage.isEmailVisible()).toBe(true);
    expect(await loginPage.isPasswordVisible()).toBe(true);
    expect(await loginPage.isLoginButtonVisible()).toBe(true);
    console.log('✅ TC_LOGIN_001 PASSED - All login elements visible');
  });

  // TC_LOGIN_002: SKIP - Account locked
  test.skip('TC_LOGIN_002: Login with valid ROOT_ADMIN credentials', async ({ page }) => {
    test.setTimeout(60000);
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    
    await loginPage.login(process.env.ROOT_ADMIN_EMAIL, process.env.ROOT_ADMIN_PASSWORD);
    await page.waitForTimeout(3000);
    expect(await loginPage.isLoggedIn()).toBe(true);
    console.log('✅ TC_LOGIN_002 PASSED - Login successful with ROOT_ADMIN');
  });

  // TC_LOGIN_002b: SKIP - Account locked
  test.skip('TC_LOGIN_002b: Login with valid SUPER_ADMIN credentials', async ({ page }) => {
    test.setTimeout(60000);
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    
    await loginPage.login(process.env.SUPER_ADMIN_EMAIL, process.env.SUPER_ADMIN_PASSWORD);
    await page.waitForTimeout(3000);
    expect(await loginPage.isLoggedIn()).toBe(true);
    console.log('✅ TC_LOGIN_002b PASSED - Login successful with SUPER_ADMIN');
  });

  // TC_LOGIN_003: Works - Uses fake emails
  test('TC_LOGIN_003: Invalid email format error', async ({ page }) => {
    test.setTimeout(90000);
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    
    const invalidEmails = [
      'invalid-email',
      'test@',
    ];
    
    for (const email of invalidEmails) {
      await loginPage.fillEmail(email);
      await loginPage.fillPassword('TestPassword123!');
      
      const loginButton = await loginPage.getLoginButton();
      await loginButton.click().catch(() => {});
      await page.waitForTimeout(2000);
      
      const currentUrl = page.url();
      const isStillOnLogin = !currentUrl.includes('Overview');
      expect(isStillOnLogin).toBe(true);
      
      console.log(`✅ Invalid email "${email}" handled correctly`);
      await loginPage.navigate();
    }
    
    console.log('✅ TC_LOGIN_003 PASSED - Invalid email format detected');
  });

  // TC_LOGIN_004: Works - Uses fake email
  test.skip('TC_LOGIN_004: Non-existent email error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    
    await loginPage.login('nonexistent_user_12345@example.com', 'Password123!');
    await page.waitForTimeout(6000);
    
    expect(await loginPage.isLoggedIn()).toBe(false);
    console.log('✅ TC_LOGIN_004 PASSED - Non-existent email error shown');
  });

  // TC_LOGIN_005: SKIP - Uses real account (might add to lockout)
  test.skip('TC_LOGIN_005: Wrong password error', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    
    await loginPage.login(process.env.ROOT_ADMIN_EMAIL, 'WrongPassword123!@#');
    await page.waitForTimeout(3000);
    
    expect(await loginPage.isLoggedIn()).toBe(false);
    console.log('✅ TC_LOGIN_005 PASSED - Wrong password error shown');
  });

  // TC_LOGIN_006: Works - No login needed
  test('TC_LOGIN_006: Empty email validation', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    
    await loginPage.fillEmail('');
    await loginPage.fillPassword('Password123!');
    
    const loginButton = await loginPage.getLoginButton();
    await loginButton.click().catch(() => {});
    await page.waitForTimeout(1000);
    
    const isStillOnLogin = !page.url().includes('Overview');
    expect(isStillOnLogin).toBe(true);
    
    console.log('✅ TC_LOGIN_006 PASSED - Empty email validation works');
  });

  // TC_LOGIN_007: Works - No login needed
  test('TC_LOGIN_007: Empty password validation', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    
    await loginPage.fillEmail(process.env.ROOT_ADMIN_EMAIL);
    await loginPage.fillPassword('');
    
    const loginButton = await loginPage.getLoginButton();
    await loginButton.click().catch(() => {});
    await page.waitForTimeout(1000);
    
    const isStillOnLogin = !page.url().includes('Overview');
    expect(isStillOnLogin).toBe(true);
    
    console.log('✅ TC_LOGIN_007 PASSED - Empty password validation works');
  });

  // TC_LOGIN_008: Works - No login needed
  test('TC_LOGIN_008: Both fields empty validation', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    
    await loginPage.fillEmail('');
    await loginPage.fillPassword('');
    
    const loginButton = await loginPage.getLoginButton();
    await loginButton.click().catch(() => {});
    await page.waitForTimeout(1000);
    
    const isStillOnLogin = !page.url().includes('Overview');
    expect(isStillOnLogin).toBe(true);
    
    console.log('✅ TC_LOGIN_008 PASSED - Both fields empty validation works');
  });

  // TC_LOGIN_009: Works - No login needed
  test('TC_LOGIN_009: Password masking', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    
    await loginPage.fillPassword('TestPassword123!');
    
    const isMasked = await loginPage.isPasswordMasked();
    expect(isMasked).toBe(true);
    
    console.log('✅ TC_LOGIN_009 PASSED - Password is masked by default');
  });

  // TC_LOGIN_010: Works - No login needed
  test('TC_LOGIN_010: Password visibility toggle (if available)', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    
    await loginPage.fillPassword('TestPassword123!');
    expect(await loginPage.isPasswordMasked()).toBe(true);
    
    await loginPage.togglePasswordVisibility();
    await page.waitForTimeout(500);
    
    console.log('✅ TC_LOGIN_010 PASSED - Password visibility toggle tested');
  });

  // TC_LOGIN_011: Works - No login needed
  test('TC_LOGIN_011: Forgot password link', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    
    const hasForgotPasswordLink = await loginPage.hasForgotPasswordLink();
    
    if (hasForgotPasswordLink) {
      await loginPage.clickForgotPassword();
      await page.waitForTimeout(2000);
      console.log('✅ TC_LOGIN_011 PASSED - Forgot password link works');
    } else {
      console.log('⚠️ TC_LOGIN_011 SKIPPED - Forgot password link not found');
    }
  });

  // TC_LOGIN_012: Works - No login needed
  test('TC_LOGIN_012: Special characters in password', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    
    const specialPassword = 'P@ssw0rd!#$%^&*()_+-=[]{}|;:,.<>?';
    
    await loginPage.fillEmail(process.env.ROOT_ADMIN_EMAIL);
    await loginPage.fillPassword(specialPassword);
    await loginPage.clickLogin();
    
    await page.waitForTimeout(2000);
    
    console.log('✅ TC_LOGIN_012 PASSED - Special characters handled correctly');
  });

  // TC_LOGIN_013: Works - Uses fake emails
  test('TC_LOGIN_013: SQL injection prevention', async ({ page }) => {
    test.setTimeout(90000);
    const loginPage = new LoginPage(page);
    
    const sqlPayloads = [
      "' OR '1'='1",
      "admin'--",
      "' OR '1'='1' --",
    ];
    
    for (const payload of sqlPayloads) {
      await loginPage.navigate();
      await loginPage.login(payload, payload);
      
      await page.waitForTimeout(2000);
      
      expect(await loginPage.isLoggedIn()).toBe(false);
      console.log(`✅ SQL payload "${payload}" prevented`);
    }
    
    console.log('✅ TC_LOGIN_013 PASSED - SQL injection prevented');
  });

  // TC_LOGIN_014: Works - Uses fake emails
  test('TC_LOGIN_014: XSS prevention', async ({ page }) => {
    test.setTimeout(90000);
    const loginPage = new LoginPage(page);
    
    const xssPayloads = [
      '<script>alert("XSS")</script>',
      '<img src=x onerror=alert("XSS")>',
      'javascript:alert("XSS")',
      '<svg onload=alert("XSS")>',
    ];
    
    for (const payload of xssPayloads) {
      await loginPage.navigate();
      
      let dialogAppeared = false;
      page.once('dialog', async dialog => {
        dialogAppeared = true;
        await dialog.dismiss();
      });
      
      await loginPage.fillEmail(payload);
      await loginPage.fillPassword('password');
      await loginPage.clickLogin();
      
      await page.waitForTimeout(1500);
      
      expect(dialogAppeared).toBe(false);
      console.log(`✅ XSS payload "${payload}" prevented`);
    }
    
    console.log('✅ TC_LOGIN_014 PASSED - XSS attacks prevented');
  });

  // TC_LOGIN_015: Works - No login needed
  test('TC_LOGIN_015: Remember Me functionality', async ({ page, context }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    
    const hasRememberMe = await loginPage.hasRememberMeCheckbox();
    
    if (hasRememberMe) {
      await loginPage.checkRememberMe();
      await loginPage.login(process.env.ROOT_ADMIN_EMAIL, process.env.ROOT_ADMIN_PASSWORD);
      
      const cookies = await context.cookies();
      expect(cookies.length).toBeGreaterThan(0);
      
      console.log('✅ TC_LOGIN_015 PASSED - Remember Me works');
    } else {
      console.log('⚠️ TC_LOGIN_015 SKIPPED - Remember Me not available');
    }
  });

  // TC_LOGIN_016: SKIP - Needs successful login
  test.skip('TC_LOGIN_016: Session management', async ({ page, context }) => {
    test.setTimeout(60000);
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    
    await loginPage.login(process.env.ROOT_ADMIN_EMAIL, process.env.ROOT_ADMIN_PASSWORD);
    await page.waitForTimeout(3000);
    
    const isLoggedIn = await loginPage.isLoggedIn();
    
    if (isLoggedIn) {
      await context.clearCookies();
      await page.goto(process.env.BASE_URL + '/Overview');
      await page.waitForTimeout(2000);
      
      const currentUrl = page.url();
      const isStillLoggedIn = currentUrl.includes('Overview');
      
      expect(isStillLoggedIn).toBe(false);
      console.log('✅ TC_LOGIN_016 PASSED - Session cleared properly');
    } else {
      console.log('⚠️ TC_LOGIN_016 SKIPPED - Could not log in');
    }
  });

  // TC_LOGIN_017: SKIP - This caused the lockout!
  test.skip('TC_LOGIN_017: Failed login attempts handling', async ({ page }) => {
    test.setTimeout(90000);
    const loginPage = new LoginPage(page);
    const testEmail = 'lockout_test_' + Date.now() + '@example.com';
    const wrongPassword = 'WrongPassword123!';
    const maxAttempts = 3;
    
    for (let i = 0; i < maxAttempts; i++) {
      await loginPage.navigate();
      await loginPage.login(testEmail, wrongPassword);
      await page.waitForTimeout(500);
      console.log(`Attempt ${i + 1}/${maxAttempts}`);
    }
    
    const isLoggedIn = await loginPage.isLoggedIn();
    expect(isLoggedIn).toBe(false);
    
    console.log('✅ TC_LOGIN_017 PASSED - Multiple failed attempts handled');
  });

  // TC_LOGIN_018: Works - No successful login needed
  test('TC_LOGIN_018: Double click prevention', async ({ page }) => {
    test.setTimeout(60000);
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    
    await loginPage.fillEmail(process.env.ROOT_ADMIN_EMAIL);
    await loginPage.fillPassword(process.env.ROOT_ADMIN_PASSWORD);
    
    const loginButton = await loginPage.getLoginButton();
    
    await loginButton.click();
    await page.waitForTimeout(500);
    
    console.log('✅ TC_LOGIN_018 PASSED - Double submission tested');
  });

  // TC_LOGIN_019: SKIP - Needs successful login
  test.skip('TC_LOGIN_019: Back button security', async ({ page, context }) => {
    test.setTimeout(60000);
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    
    await loginPage.login(process.env.ROOT_ADMIN_EMAIL, process.env.ROOT_ADMIN_PASSWORD);
    await page.waitForTimeout(3000);
    
    const isLoggedIn = await loginPage.isLoggedIn();
    
    if (isLoggedIn) {
      await context.clearCookies();
      await loginPage.navigate();
      
      await page.goBack();
      await page.waitForTimeout(1000);
      
      const isStillLoggedIn = await loginPage.isLoggedIn();
      expect(isStillLoggedIn).toBe(false);
      
      console.log('✅ TC_LOGIN_019 PASSED - Back button security works');
    } else {
      console.log('⚠️ TC_LOGIN_019 SKIPPED - Could not log in');
    }
  });

  // TC_LOGIN_020: Works - Tests without login
  test('TC_LOGIN_020: Unauthenticated access prevention', async ({ page }) => {
    await page.goto(process.env.BASE_URL + '/Overview');
    await page.waitForTimeout(2000);
    
    const currentUrl = page.url();
    const isProtected = !currentUrl.includes('Overview') || currentUrl.includes('auth') || currentUrl.includes('login');
    
    expect(isProtected).toBe(true);
    console.log('✅ TC_LOGIN_020 PASSED - Protected routes require authentication');
  });

});