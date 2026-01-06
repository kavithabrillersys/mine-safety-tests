import { Page, Locator, expect } from '@playwright/test';
import TestHelpers from '../../../utils/testHelpers';
import logger from '../../../utils/logger';

class LoginPage {
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly forgotPasswordLink: Locator;
  readonly resetSendButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.emailInput = page.locator('input[type="email"]');
    this.passwordInput = page.locator('input[type="password"]');
    this.loginButton = page.locator('button[type="submit"]');
    this.errorMessage = page.locator('[role="alert"], .error, .error-message');

    // Auth0 forgot password link
    this.forgotPasswordLink = page.locator(
      'a.auth0-lock-alternative-link:has-text("remember your password")'
    );

    // Auth0 reset send button
    this.resetSendButton = page.getByRole('button', { name: /send|continue/i });
  }

  async navigate(): Promise<void> {
    const baseUrl = TestHelpers.getEnv('BASE_URL');
    await this.page.goto(baseUrl);
    await expect(this.emailInput).toBeVisible();
    logger.success('Login page loaded');
  }

  async enterEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  async enterPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  async clickLogin(): Promise<void> {
    await expect(this.loginButton).toBeVisible();
    await this.loginButton.click();
  }

  async clickForgotPassword(): Promise<void> {
    await expect(this.forgotPasswordLink).toBeVisible();
    await this.forgotPasswordLink.click();
  }

  async clickResetSend(): Promise<void> {
    await expect(this.resetSendButton).toBeVisible({ timeout: 10000 });
    await this.resetSendButton.click();
  }

  async loginSuccess(email: string, password: string): Promise<void> {
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickLogin();
    await this.page.waitForURL(/Overview/, { timeout: 30000 });
    logger.success('Login successful');
  }

  async attemptLogin(email: string, password: string): Promise<void> {
    await this.enterEmail(email);
    await this.enterPassword(password);
    await this.clickLogin();
  }

  async isOnDashboard(): Promise<boolean> {
    return this.page.url().includes('Overview');
  }

  async hasError(): Promise<boolean> {
    return await this.errorMessage.first().isVisible().catch(() => false);
  }
}

export default LoginPage;
