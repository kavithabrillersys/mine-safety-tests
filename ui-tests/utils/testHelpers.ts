// ============================================
// FILE: ui-tests/utils/testHelpers.ts
// ============================================

import { Page, Locator, BrowserContext } from '@playwright/test';
import * as path from 'path';
import * as fs from 'fs';

class TestHelpers {
  /**
   * Take a screenshot with a descriptive filename
   * @param page - Playwright page object
   * @param testName - Name of the test
   * @param description - Description for the screenshot
   */
  static async takeScreenshot(
    page: Page,
    testName: string,
    description: string = ''
  ): Promise<string> {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const filename = `${testName}-${description}-${timestamp}.png`
      .replace(/\s+/g, '-')
      .toLowerCase();

    const screenshotPath = path.join('screenshots', filename);

    // Create screenshots directory if it doesn't exist
    if (!fs.existsSync('screenshots')) {
      fs.mkdirSync('screenshots', { recursive: true });
    }

    await page.screenshot({ path: screenshotPath, fullPage: true });
    console.log(`📸 Screenshot saved: ${screenshotPath}`);
    return screenshotPath;
  }

  /**
   * Wait for element to be visible with custom timeout
   * @param element - Playwright locator
   * @param timeout - Timeout in milliseconds
   */
  static async waitForElement(element: Locator, timeout: number = 10000): Promise<boolean> {
    try {
      await element.waitFor({ state: 'visible', timeout });
      return true;
    } catch (error) {
      console.error(`❌ Element not visible after ${timeout}ms`);
      return false;
    }
  }

  /**
   * Wait for URL to match pattern
   * @param page - Playwright page object
   * @param pattern - URL pattern to match
   * @param timeout - Timeout in milliseconds
   */
  static async waitForURL(
    page: Page,
    pattern: RegExp | string,
    timeout: number = 15000
  ): Promise<boolean> {
    try {
      await page.waitForURL(pattern, { timeout });
      return true;
    } catch (error) {
      console.error(`❌ URL did not match pattern after ${timeout}ms`);
      console.error(`Current URL: ${page.url()}`);
      return false;
    }
  }

  /**
   * Wait for network to be idle
   * @param page - Playwright page object
   * @param timeout - Timeout in milliseconds
   */
  static async waitForNetworkIdle(page: Page, timeout: number = 30000): Promise<boolean> {
    try {
      await page.waitForLoadState('networkidle', { timeout });
      return true;
    } catch (error) {
      console.error(`❌ Network did not become idle after ${timeout}ms`);
      return false;
    }
  }

  /**
   * Wait for navigation after action
   * @param page - Playwright page object
   * @param timeout - Timeout in milliseconds
   */
  static async waitForNavigation(page: Page, timeout: number = 15000): Promise<boolean> {
    try {
      await page.waitForLoadState('networkidle', { timeout });
      return true;
    } catch (error) {
      console.error(`❌ Navigation timeout after ${timeout}ms`);
      return false;
    }
  }

  /**
   * Clear all cookies and local storage
   * @param context - Playwright context object
   */
  static async clearSession(context: BrowserContext): Promise<void> {
    await context.clearCookies();
    await context.clearPermissions();
    console.log('🧹 Session cleared (cookies and permissions)');
  }

  /**
   * Generate random email for testing
   * @param prefix - Email prefix
   * @returns Random email
   */
  static generateRandomEmail(prefix: string = 'test'): string {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000);
    return `${prefix}-${timestamp}-${random}@example.com`;
  }

  /**
   * Generate random password
   * @param length - Password length
   * @returns Random password
   */
  static generateRandomPassword(length: number = 12): string {
    const uppercase = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lowercase = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const special = '!@#$%^&*()_+-=';
    const allChars = uppercase + lowercase + numbers + special;

    let password = '';
    password += uppercase[Math.floor(Math.random() * uppercase.length)];
    password += lowercase[Math.floor(Math.random() * lowercase.length)];
    password += numbers[Math.floor(Math.random() * numbers.length)];
    password += special[Math.floor(Math.random() * special.length)];

    for (let i = password.length; i < length; i++) {
      password += allChars[Math.floor(Math.random() * allChars.length)];
    }

    return password
      .split('')
      .sort(() => Math.random() - 0.5)
      .join('');
  }

  /**
   * Check if element exists on page
   * @param element - Playwright locator
   * @returns True if element exists
   */
  static async elementExists(element: Locator): Promise<boolean> {
    try {
      const count = await element.count();
      return count > 0;
    } catch {
      return false;
    }
  }

  /**
   * Get current timestamp for logging
   * @returns Formatted timestamp
   */
  static getTimestamp(): string {
    return new Date().toISOString();
  }

  /**
   * Retry an action multiple times
   * @param action - Async function to retry
   * @param maxRetries - Maximum number of retries
   * @param delay - Delay between retries in ms
   */
  static async retryAction<T>(
    action: () => Promise<T>,
    maxRetries: number = 3,
    delay: number = 1000
  ): Promise<T> {
    for (let i = 0; i < maxRetries; i++) {
      try {
        return await action();
      } catch (error) {
        if (i === maxRetries - 1) {
          throw error;
        }
        console.log(`⚠️ Retry ${i + 1}/${maxRetries} after ${delay}ms`);
        await this.sleep(delay);
      }
    }
    throw new Error('Retry failed');
  }

  /**
   * Sleep for specified milliseconds
   * @param ms - Milliseconds to sleep
   */
  static async sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Get environment variable with fallback
   * @param key - Environment variable key
   * @param defaultValue - Default value if not found
   * @returns Environment variable value or default
   */
  static getEnv(key: string, defaultValue: string = ''): string {
    return process.env[key] || defaultValue;
  }

  /**
   * Format test duration
   * @param startTime - Start time in ms
   * @param endTime - End time in ms
   * @returns Formatted duration
   */
  static formatDuration(startTime: number, endTime: number): string {
    const duration = endTime - startTime;
    const seconds = Math.floor(duration / 1000);
    const milliseconds = duration % 1000;
    return `${seconds}.${milliseconds}s`;
  }
}

export default TestHelpers;
