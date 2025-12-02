// ui-tests/pages/auth/LoginPage.js

class LoginPage {
  constructor(page) {
    this.page = page;

    // Auth0 login form selectors
    this.emailInput = page.locator('input[type="email"]');
    this.passwordInput = page.locator('input[type="password"]');
    this.loginButton = page.locator('button[type="submit"]');

    // Additional selectors for extended functionality
    this.errorMessage = page.locator('.error, [role="alert"], .alert-danger, .error-message');
    this.passwordToggle = page
      .locator('[aria-label*="password"], button[type="button"]')
      .filter({ hasText: /show|hide/i });
    this.forgotPasswordLink = page.locator('a[href*="forgot"], a:has-text("Forgot")');
    this.rememberMeCheckbox = page.locator('input[type="checkbox"][name*="remember"]');
    this.logoutButton = page.locator(
      'button:has-text("Logout"), a:has-text("Logout"), [data-testid="logout"]'
    );
  }

  async navigate() {
    const baseUrl = process.env.BASE_URL || 'https://brillersys.net/minesafety';
    console.log('🔗 Navigating to:', baseUrl);

    await this.page.goto(baseUrl);
    await this.page.waitForLoadState('networkidle');
    
    // ✅ Removed waitForTimeout(2000) - next line already waits for element

    // Wait for email input to be visible
    await this.emailInput.waitFor({ state: 'visible', timeout: 10000 });
    console.log('✅ Login page loaded');
  }

  async login(email, password) {
    console.log('Logging in with:', email);

    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();

    // Wait for navigation to complete
    try {
      await this.page.waitForURL('**/Overview', { timeout: 20000 });
      console.log('✅ Logged in successfully');
    } catch (error) {
      console.log('⚠️ Login failed - did not navigate to Overview');
      console.log('Current URL:', this.page.url());

      // Check for error messages
      const hasError = await this.hasErrorMessage();
      if (hasError) {
        const errorMsg = await this.getErrorMessage();
        console.log('Error message:', errorMsg);
      }

      // Don't throw - let the test assertion handle it
    }
  }

  async enterEmail(email) {
    await this.emailInput.fill(email);
  }

  async enterPassword(password) {
    await this.passwordInput.fill(password);
  }

  async fillEmail(email) {
    await this.emailInput.fill(email);
  }

  async fillPassword(password) {
    await this.passwordInput.fill(password);
  }

  async clickLogin() {
    await this.loginButton.click();
  }

  async isEmailVisible() {
    return await this.emailInput.isVisible();
  }

  async isPasswordVisible() {
    return await this.passwordInput.isVisible();
  }

  async isLoginButtonVisible() {
    return await this.loginButton.isVisible();
  }

  async getPageTitle() {
    return await this.page.title();
  }

  async getCurrentURL() {
    return this.page.url();
  }

  async isLoggedIn() {
    const url = this.page.url();
    return url.includes('Overview');
  }

  // Error handling methods
  async getErrorMessage() {
    try {
      await this.errorMessage.first().waitFor({ state: 'visible', timeout: 3000 });
      const errorText = await this.errorMessage.first().textContent();
      return errorText.trim();
    } catch {
      // Check for Auth0 specific error messages
      const auth0Error = await this.page
        .locator('.auth0-lock-error-msg, .auth0-global-message-error')
        .first()
        .textContent()
        .catch(() => '');
      return auth0Error.trim() || 'No error message found';
    }
  }

  async hasErrorMessage() {
    try {
      const count = await this.errorMessage.count();
      if (count > 0) {
        return await this.errorMessage.first().isVisible();
      }
      // Check Auth0 specific errors
      const auth0ErrorCount = await this.page
        .locator('.auth0-lock-error-msg, .auth0-global-message-error')
        .count();
      return auth0ErrorCount > 0;
    } catch {
      return false;
    }
  }

  // Password masking and visibility methods
  async isPasswordMasked() {
    const inputType = await this.passwordInput.getAttribute('type');
    return inputType === 'password';
  }

  async togglePasswordVisibility() {
    try {
      // Try to find and click password visibility toggle
      const toggleButton = this.passwordToggle.first();
      const isVisible = await toggleButton.isVisible({ timeout: 2000 });
      if (isVisible) {
        await toggleButton.click();
      } else {
        console.log('⚠️ Password visibility toggle not found');
      }
    } catch (error) {
      console.log('⚠️ Password toggle not available on this login form');
    }
  }

  // Forgot password methods
  async hasForgotPasswordLink() {
    try {
      const count = await this.forgotPasswordLink.count();
      return count > 0 && (await this.forgotPasswordLink.first().isVisible());
    } catch {
      return false;
    }
  }

  async clickForgotPassword() {
    await this.forgotPasswordLink.first().click();
  }

  // Remember Me methods
  async hasRememberMeCheckbox() {
    try {
      const count = await this.rememberMeCheckbox.count();
      return count > 0;
    } catch {
      return false;
    }
  }

  async checkRememberMe() {
    try {
      const checkbox = this.rememberMeCheckbox.first();
      if (await checkbox.isVisible({ timeout: 2000 })) {
        await checkbox.check();
      }
    } catch {
      console.log('⚠️ Remember Me checkbox not found');
    }
  }

  // Login button state
  async isLoginButtonDisabled() {
    try {
      const isDisabled = await this.loginButton.isDisabled();
      return isDisabled;
    } catch {
      return false;
    }
  }

  async getLoginButton() {
    return this.loginButton;
  }

  // Logout functionality
  async logout() {
    try {
      // First check if we're on a logged-in page
      if (!(await this.isLoggedIn())) {
        console.log('⚠️ Not logged in, skipping logout');
        return;
      }

      // Look for logout button/link
      const logoutElements = [
        this.page.locator('button:has-text("Logout")'),
        this.page.locator('button:has-text("Log out")'),
        this.page.locator('a:has-text("Logout")'),
        this.page.locator('a:has-text("Log out")'),
        this.page.locator('[data-testid="logout"]'),
        this.page.locator('[aria-label*="logout"]'),
      ];

      for (const element of logoutElements) {
        try {
          const isVisible = await element.isVisible({ timeout: 1000 });
          if (isVisible) {
            await element.click();
            await this.page.waitForURL(/login|auth/, { timeout: 5000 });
            console.log('✅ Logged out successfully');
            return;
          }
        } catch {
          continue;
        }
      }

      // If no logout button found, manually clear session
      console.log('⚠️ Logout button not found, clearing session manually');
      await this.page.context().clearCookies();
      await this.navigate();
    } catch (error) {
      console.log('⚠️ Logout error:', error.message);
    }
  }

  // Security testing helpers
  // ✅ REMOVED: async waitForResponse() - was just calling waitForTimeout

  async clearEmailField() {
    await this.emailInput.clear();
  }

  async clearPasswordField() {
    await this.passwordInput.clear();
  }

  // Get current form values (for validation testing)
  async getEmailValue() {
    return await this.emailInput.inputValue();
  }

  async getPasswordValue() {
    return await this.passwordInput.inputValue();
  }

  // Check if fields are required
  async isEmailRequired() {
    const required = await this.emailInput.getAttribute('required');
    return required !== null;
  }

  async isPasswordRequired() {
    const required = await this.passwordInput.getAttribute('required');
    return required !== null;
  }

  // Browser validation message (HTML5 validation)
  async getEmailValidationMessage() {
    return await this.emailInput.evaluate((el) => el.validationMessage);
  }

  async getPasswordValidationMessage() {
    return await this.passwordInput.evaluate((el) => el.validationMessage);
  }

  // Check for specific Auth0 elements
  async isAuth0LoginForm() {
    const auth0Elements = await this.page.locator('.auth0-lock, [data-auth0]').count();
    return auth0Elements > 0;
  }

  // Wait for navigation after login attempt
  async waitForNavigation(timeout = 15000) {
    try {
      await this.page.waitForNavigation({ timeout });
    } catch (error) {
      console.log('⚠️ Navigation timeout or no navigation occurred');
    }
  }

  // Screenshot for debugging
  async takeScreenshot(filename) {
    await this.page.screenshot({ path: `screenshots/${filename}`, fullPage: true });
    console.log(`📸 Screenshot saved: ${filename}`);
  }
}

module.exports = LoginPage;