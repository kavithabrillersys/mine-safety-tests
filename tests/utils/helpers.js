// tests/utils/helpers.js

class TestHelpers {
  /**
   * Wait for element to be visible
   */
  static async waitForElement(page, selector, timeout = 5000) {
    await page.waitForSelector(selector, { state: 'visible', timeout });
  }

  /**
   * Take screenshot on failure
   */
  static async takeScreenshot(page, testName) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    await page.screenshot({
      path: `test-results/screenshots/${testName}-${timestamp}.png`,
      fullPage: true,
    });
  }

  /**
   * Clear browser storage
   */
  static async clearStorage(page) {
    await page.evaluate(() => {
      localStorage.clear();
      sessionStorage.clear();
    });
  }

  /**
   * Get validation message from input field
   */
  static async getValidationMessage(element) {
    return await element.evaluate((el) => el.validationMessage);
  }

  /**
   * Check if element has specific class
   */
  static async hasClass(element, className) {
    const classes = await element.getAttribute('class');
    return classes.includes(className);
  }

  /**
   * Wait for navigation with timeout
   */
  static async waitForNavigation(page, urlPattern, timeout = 10000) {
    await page.waitForURL(urlPattern, { timeout });
  }

  /**
   * Generate random email
   */
  static generateRandomEmail() {
    const random = Math.random().toString(36).substring(7);
    return `test-${random}@example.com`;
  }

  /**
   * Generate random password
   */
  static generateRandomPassword() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';
    let password = '';
    for (let i = 0; i < 12; i++) {
      password += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return password;
  }

  /**
   * Check if URL contains specific text
   */
  static async urlContains(page, text) {
    const url = page.url();
    return url.includes(text);
  }

  /**
   * Wait for error message to appear
   */
  static async waitForError(page, timeout = 3000) {
    await page.waitForSelector('.error, .alert-error, [role="alert"]', {
      state: 'visible',
      timeout,
    });
  }

  /**
   * Login helper function
   */
  static async login(page, email, password) {
    await page.goto('/');
    await page.fill('input[type="email"]', email);
    await page.fill('input[type="password"]', password);
    await page.click('button[type="submit"]');
  }

  /**
   * Logout helper function
   */
  static async logout(page) {
    await page.click('text=Logout, [data-testid="logout"]');
    await page.waitForURL(/login/i);
  }

  /**
   * Check if user is logged in
   */
  static async isLoggedIn(page) {
    return (
      (await page.url().includes('Overview')) ||
      (await page.locator('text=Welcome back').isVisible())
    );
  }

  /**
   * Wait for loading to complete
   */
  static async waitForLoading(page) {
    await page.waitForLoadState('networkidle');
  }

  /**
   * Get all console errors
   */
  static setupConsoleErrorCapture(page) {
    const errors = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    return errors;
  }
}

module.exports = TestHelpers;
