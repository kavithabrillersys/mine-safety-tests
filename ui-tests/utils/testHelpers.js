// ui-tests/utils/testHelpers.js

const path = require('path');
const fs = require('fs');

class TestHelpers {
  /**
   * Take a screenshot with a descriptive filename
   * @param {Page} page - Playwright page object
   * @param {string} testName - Name of the test
   * @param {string} description - Description for the screenshot
   */
  static async takeScreenshot(page, testName, description = '') {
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
   * @param {Locator} element - Playwright locator
   * @param {number} timeout - Timeout in milliseconds
   */
  static async waitForElement(element, timeout = 10000) {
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
   * @param {Page} page - Playwright page object
   * @param {RegExp|string} pattern - URL pattern to match
   * @param {number} timeout - Timeout in milliseconds
   */
  static async waitForURL(page, pattern, timeout = 15000) {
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
   * @param {Page} page - Playwright page object
   * @param {number} timeout - Timeout in milliseconds
   */
  static async waitForNetworkIdle(page, timeout = 30000) {
    try {
      await page.waitForLoadState('networkidle', { timeout });
      return true;
    } catch (error) {
      console.error(`❌ Network did not become idle after ${timeout}ms`);
      return false;
    }
  }

  /**
   * Clear all cookies and local storage
   * @param {BrowserContext} context - Playwright context object
   */
  static async clearSession(context) {
    await context.clearCookies();
    await context.clearPermissions();
    console.log('🧹 Session cleared (cookies and permissions)');
  }

  /**
   * Generate random email for testing
   * @param {string} prefix - Email prefix
   * @returns {string} Random email
   */
  static generateRandomEmail(prefix = 'test') {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 10000);
    return `${prefix}-${timestamp}-${random}@example.com`;
  }

  /**
   * Generate random password
   * @param {number} length - Password length
   * @returns {string} Random password
   */
  static generateRandomPassword(length = 12) {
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
    
    return password.split('').sort(() => Math.random() - 0.5).join('');
  }

  /**
   * Check if element exists on page
   * @param {Locator} element - Playwright locator
   * @returns {boolean} True if element exists
   */
  static async elementExists(element) {
    try {
      const count = await element.count();
      return count > 0;
    } catch {
      return false;
    }
  }

  /**
   * Get current timestamp for logging
   * @returns {string} Formatted timestamp
   */
  static getTimestamp() {
    return new Date().toISOString();
  }

  /**
   * Retry an action multiple times
   * @param {Function} action - Async function to retry
   * @param {number} maxRetries - Maximum number of retries
   * @param {number} delay - Delay between retries in ms
   */
  static async retryAction(action, maxRetries = 3, delay = 1000) {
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
  }

  /**
   * Sleep for specified milliseconds
   * @param {number} ms - Milliseconds to sleep
   */
  static async sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  /**
   * Get environment variable with fallback
   * @param {string} key - Environment variable key
   * @param {string} defaultValue - Default value if not found
   * @returns {string} Environment variable value or default
   */
  static getEnv(key, defaultValue = '') {
    return process.env[key] || defaultValue;
  }

  /**
   * Format test duration
   * @param {number} startTime - Start time in ms
   * @param {number} endTime - End time in ms
   * @returns {string} Formatted duration
   */
  static formatDuration(startTime, endTime) {
    const duration = endTime - startTime;
    const seconds = Math.floor(duration / 1000);
    const milliseconds = duration % 1000;
    return `${seconds}.${milliseconds}s`;
  }
}

module.exports = TestHelpers;