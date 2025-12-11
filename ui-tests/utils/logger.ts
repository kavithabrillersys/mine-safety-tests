// ============================================
// FILE: ui-tests/utils/logger.ts
// ============================================

import * as fs from 'fs';
import * as path from 'path';

class Logger {
  private logDir: string;
  private logFile: string;

  constructor() {
    this.logDir = 'logs';
    this.logFile = path.join(this.logDir, `test-${this.getDateString()}.log`);
    this.ensureLogDirectory();
  }

  /**
   * Ensure log directory exists
   */
  private ensureLogDirectory(): void {
    if (!fs.existsSync(this.logDir)) {
      fs.mkdirSync(this.logDir, { recursive: true });
    }
  }

  /**
   * Get current date string for log filename
   * @returns Date string in YYYY-MM-DD format
   */
  private getDateString(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  /**
   * Get current timestamp
   * @returns Formatted timestamp
   */
  private getTimestamp(): string {
    return new Date().toISOString();
  }

  /**
   * Write log to file and console
   * @param level - Log level (INFO, ERROR, WARN, DEBUG)
   * @param message - Log message
   * @param data - Additional data to log
   */
  private writeLog(level: string, message: string, data: any = null): void {
    const timestamp = this.getTimestamp();
    const logString = `[${timestamp}] [${level}] ${message}${data ? ' | ' + JSON.stringify(data) : ''}\n`;

    // Write to file
    fs.appendFileSync(this.logFile, logString);

    // Also log to console with color
    this.consoleLog(level, message, data);
  }

  /**
   * Console log with color coding
   * @param level - Log level
   * @param message - Log message
   * @param data - Additional data
   */
  private consoleLog(level: string, message: string, data: any = null): void {
    const timestamp = this.getTimestamp();
    const prefix = `[${timestamp}] [${level}]`;

    switch (level) {
      case 'INFO':
        console.log(`ℹ️  ${prefix} ${message}`, data || '');
        break;
      case 'SUCCESS':
        console.log(`✅ ${prefix} ${message}`, data || '');
        break;
      case 'ERROR':
        console.error(`❌ ${prefix} ${message}`, data || '');
        break;
      case 'WARN':
        console.warn(`⚠️  ${prefix} ${message}`, data || '');
        break;
      case 'DEBUG':
        console.debug(`🔍 ${prefix} ${message}`, data || '');
        break;
      default:
        console.log(`${prefix} ${message}`, data || '');
    }
  }

  /**
   * Log info message
   * @param message - Message to log
   * @param data - Additional data
   */
  info(message: string, data: any = null): void {
    this.writeLog('INFO', message, data);
  }

  /**
   * Log success message
   * @param message - Message to log
   * @param data - Additional data
   */
  success(message: string, data: any = null): void {
    this.writeLog('SUCCESS', message, data);
  }

  /**
   * Log error message
   * @param message - Message to log
   * @param data - Additional data
   */
  error(message: string, data: any = null): void {
    this.writeLog('ERROR', message, data);
  }

  /**
   * Log warning message
   * @param message - Message to log
   * @param data - Additional data
   */
  warn(message: string, data: any = null): void {
    this.writeLog('WARN', message, data);
  }

  /**
   * Log debug message
   * @param message - Message to log
   * @param data - Additional data
   */
  debug(message: string, data: any = null): void {
    this.writeLog('DEBUG', message, data);
  }

  /**
   * Log test start
   * @param testName - Name of the test
   */
  testStart(testName: string): void {
    this.info(`🚀 TEST STARTED: ${testName}`);
  }

  /**
   * Log test end
   * @param testName - Name of the test
   * @param status - Test status (PASSED/FAILED)
   * @param duration - Test duration in ms
   */
  testEnd(testName: string, status: string, duration: number | null = null): void {
    const durationStr = duration ? ` (${duration}ms)` : '';
    if (status === 'PASSED') {
      this.success(`✅ TEST PASSED: ${testName}${durationStr}`);
    } else {
      this.error(`❌ TEST FAILED: ${testName}${durationStr}`);
    }
  }

  /**
   * Log test step
   * @param stepName - Name of the step
   * @param description - Step description
   */
  step(stepName: string, description: string = ''): void {
    this.info(`📍 STEP: ${stepName}${description ? ' - ' + description : ''}`);
  }

  /**
   * Log API request
   * @param method - HTTP method
   * @param url - Request URL
   * @param payload - Request payload
   */
  apiRequest(method: string, url: string, payload: any = null): void {
    this.debug(`🌐 API REQUEST: ${method} ${url}`, payload);
  }

  /**
   * Log API response
   * @param status - Response status code
   * @param url - Request URL
   * @param data - Response data
   */
  apiResponse(status: number, url: string, data: any = null): void {
    this.debug(`📡 API RESPONSE: ${status} ${url}`, data);
  }

  /**
   * Log screenshot taken
   * @param screenshotPath - Screenshot file path
   */
  screenshot(screenshotPath: string): void {
    this.info(`📸 Screenshot saved: ${screenshotPath}`);
  }

  /**
   * Clear old log files (keep last N days)
   * @param daysToKeep - Number of days to keep logs
   */
  cleanOldLogs(daysToKeep: number = 7): void {
    const files = fs.readdirSync(this.logDir);
    const now = Date.now();
    const maxAge = daysToKeep * 24 * 60 * 60 * 1000;

    files.forEach(file => {
      const filePath = path.join(this.logDir, file);
      const stats = fs.statSync(filePath);
      const age = now - stats.mtime.getTime();

      if (age > maxAge) {
        fs.unlinkSync(filePath);
        console.log(`🗑️  Deleted old log: ${file}`);
      }
    });
  }
}

// Export singleton instance
export default new Logger();
