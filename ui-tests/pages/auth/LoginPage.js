// ui-tests/pages/auth/LoginPage.js

const TestHelpers = require('../../utils/testHelpers');
const logger = require('../../utils/logger');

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
    const baseUrl = TestHelpers.getEnv('BASE_URL', 'https://brillersys.net/minesafety');
    logger.info(`Navigating to: ${baseUrl}`);

    await this.page.goto(baseUrl);
    await TestHelpers.waitForNetworkIdle(this.page);

    // Wait for email input to be visible
    await TestHelpers.waitForElement(this.emailInput, 10000);
    logger.success('Login page loaded');
  }

  async login(email, password) {
    logger.step('Login', `Attempting login with: ${email}`);

    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();

    // Wait for navigation to complete
    try {
      await TestHelpers.waitForURL(this.page, /Overview/, 20000);
      logger.success('Logged in successfully');
    } catch (error) {
      logger.warn('Login failed - did not navigate to Overview');
      logger.debug('Current URL', { url: this.page.url() });

      // Check for error messages
      const hasError = await this.hasErrorMessage();
      if (hasError) {
        const errorMsg = await this.getErrorMessage();
        logger.error('Login error message', { message: errorMsg });
      }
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
    return await TestHelpers.elementExists(this.errorMessage);
  }

  // Password masking and visibility methods
  async isPasswordMasked() {
    const inputType = await this.passwordInput.getAttribute('type');
    return inputType === 'password';
  }

  async togglePasswordVisibility() {
    try {
      const toggleButton = this.passwordToggle.first();
      const isVisible = await toggleButton.isVisible({ timeout: 2000 });
      if (isVisible) {
        await toggleButton.click();
      } else {
        logger.warn('Password visibility toggle not found');
      }
    } catch (error) {
      logger.warn('Password toggle not available on this login form');
    }
  }

  // Forgot password methods
  async hasForgotPasswordLink() {
    return await TestHelpers.elementExists(this.forgotPasswordLink);
  }

  async clickForgotPassword() {
    await this.forgotPasswordLink.first().click();
  }

  // Remember Me methods
  async hasRememberMeCheckbox() {
    return await TestHelpers.elementExists(this.rememberMeCheckbox);
  }

  async checkRememberMe() {
    try {
      const checkbox = this.rememberMeCheckbox.first();
      if (await checkbox.isVisible({ timeout: 2000 })) {
        await checkbox.check();
      }
    } catch {
      logger.warn('Remember Me checkbox not found');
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
        logger.warn('Not logged in, skipping logout');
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
            logger.success('Logged out successfully');
            return;
          }
        } catch {
          continue;
        }
      }

      // If no logout button found, manually clear session
      logger.warn('Logout button not found, clearing session manually');
      await TestHelpers.clearSession(this.page.context());
      await this.navigate();
    } catch (error) {
      logger.error('Logout error', { error: error.message });
    }
  }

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
      logger.warn('Navigation timeout or no navigation occurred');
    }
  }

  // Screenshot for debugging
  async takeScreenshot(filename) {
    await TestHelpers.takeScreenshot(this.page, filename);
  }
}

module.exports = LoginPage;