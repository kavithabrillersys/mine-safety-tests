// ui-tests/pages/auth/LoginPage.ts

import { Page, Locator, BrowserContext } from '@playwright/test';
import TestHelpers from '../../utils/testHelpers';
import logger from '../../utils/logger';

class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly passwordToggle: Locator;
  readonly forgotPasswordLink: Locator;
  readonly rememberMeCheckbox: Locator;
  readonly logoutButton: Locator;

  constructor(page: Page) {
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

  async navigate(): Promise<void> {
    const baseUrl = TestHelpers.getEnv('BASE_URL', 'https://brillersys.net/minesafety');
    logger.info(`Navigating to: ${baseUrl}`);

    await this.page.goto(baseUrl);
    await TestHelpers.waitForNetworkIdle(this.page);

    // Wait for email input to be visible
    await TestHelpers.waitForElement(this.emailInput, 10000);
    logger.success('Login page loaded');
  }

  async login(email: string, password: string): Promise<void> {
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

  async enterEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  async enterPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  async fillEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  async fillPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  async clickLogin(): Promise<void> {
    await this.loginButton.click();
  }

  async isEmailVisible(): Promise<boolean> {
    return await this.emailInput.isVisible();
  }

  async isPasswordVisible(): Promise<boolean> {
    return await this.passwordInput.isVisible();
  }

  async isLoginButtonVisible(): Promise<boolean> {
    return await this.loginButton.isVisible();
  }

  async getPageTitle(): Promise<string> {
    return await this.page.title();
  }

  async getCurrentURL(): Promise<string> {
    return this.page.url();
  }

  async isLoggedIn(): Promise<boolean> {
    const url = this.page.url();
    return url.includes('Overview');
  }

  // Error handling methods
  async getErrorMessage(): Promise<string> {
    try {
      await this.errorMessage.first().waitFor({ state: 'visible', timeout: 3000 });
      const errorText = await this.errorMessage.first().textContent();
      return errorText?.trim() || '';
    } catch {
      // Check for Auth0 specific error messages
      const auth0Error = await this.page
        .locator('.auth0-lock-error-msg, .auth0-global-message-error')
        .first()
        .textContent()
        .catch(() => '');
      return auth0Error?.trim() || 'No error message found';
    }
  }

  async hasErrorMessage(): Promise<boolean> {
    return await TestHelpers.elementExists(this.errorMessage);
  }

  // Password masking and visibility methods
  async isPasswordMasked(): Promise<boolean> {
    const inputType = await this.passwordInput.getAttribute('type');
    return inputType === 'password';
  }

  async togglePasswordVisibility(): Promise<void> {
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
  async hasForgotPasswordLink(): Promise<boolean> {
    return await TestHelpers.elementExists(this.forgotPasswordLink);
  }

  async clickForgotPassword(): Promise<void> {
    await this.forgotPasswordLink.first().click();
  }

  // Remember Me methods
  async hasRememberMeCheckbox(): Promise<boolean> {
    return await TestHelpers.elementExists(this.rememberMeCheckbox);
  }

  async checkRememberMe(): Promise<void> {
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
  async isLoginButtonDisabled(): Promise<boolean> {
    try {
      const isDisabled = await this.loginButton.isDisabled();
      return isDisabled;
    } catch {
      return false;
    }
  }

  async getLoginButton(): Promise<Locator> {
    return this.loginButton;
  }

  // Logout functionality
  async logout(): Promise<void> {
    try {
      // First check if we're on a logged-in page
      if (!(await this.isLoggedIn())) {
        logger.warn('Not logged in, skipping logout');
        return;
      }

      // Look for logout button/link
      const logoutElements: Locator[] = [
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
      const errorMessage = error instanceof Error ? error.message : 'Unknown error';
      logger.error('Logout error', { error: errorMessage });
    }
  }

  async clearEmailField(): Promise<void> {
    await this.emailInput.clear();
  }

  async clearPasswordField(): Promise<void> {
    await this.passwordInput.clear();
  }

  // Get current form values (for validation testing)
  async getEmailValue(): Promise<string> {
    return await this.emailInput.inputValue();
  }

  async getPasswordValue(): Promise<string> {
    return await this.passwordInput.inputValue();
  }

  // Check if fields are required
  async isEmailRequired(): Promise<boolean> {
    const required = await this.emailInput.getAttribute('required');
    return required !== null;
  }

  async isPasswordRequired(): Promise<boolean> {
    const required = await this.passwordInput.getAttribute('required');
    return required !== null;
  }

  // Browser validation message (HTML5 validation)
  async getEmailValidationMessage(): Promise<string> {
    return await this.emailInput.evaluate((el: HTMLInputElement) => el.validationMessage);
  }

  async getPasswordValidationMessage(): Promise<string> {
    return await this.passwordInput.evaluate((el: HTMLInputElement) => el.validationMessage);
  }

  // Check for specific Auth0 elements
  async isAuth0LoginForm(): Promise<boolean> {
    const auth0Elements = await this.page.locator('.auth0-lock, [data-auth0]').count();
    return auth0Elements > 0;
  }

  // Wait for navigation after login attempt
  async waitForNavigation(timeout: number = 15000): Promise<void> {
    try {
      await this.page.waitForNavigation({ timeout });
    } catch (error) {
      logger.warn('Navigation timeout or no navigation occurred');
    }
  }

  // Screenshot for debugging
  async takeScreenshot(filename: string): Promise<void> {
    await TestHelpers.takeScreenshot(this.page, filename);
  }
}

export default LoginPage;