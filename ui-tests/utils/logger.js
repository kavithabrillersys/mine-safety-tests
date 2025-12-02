// ui-tests/utils/logger.js

const fs = require('fs');
const path = require('path');

class Logger {
  constructor() {
    this.logDir = 'logs';
    this.logFile = path.join(this.logDir, `test-${this.getDateString()}.log`);
    this.ensureLogDirectory();
  }

  /**
   * Ensure log directory exists
   */
  ensureLogDirectory() {
    if (!fs.existsSync(this.logDir)) {
      fs.mkdirSync(this.logDir, { recursive: true });
    }
  }

  /**
   * Get current date string for log filename
   * @returns {string} Date string in YYYY-MM-DD format
   */
  getDateString() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  /**
   * Get current timestamp
   * @returns {string} Formatted timestamp
   */
  getTimestamp() {
    return new Date().toISOString();
  }

  /**
   * Write log to file and console
   * @param {string} level - Log level (INFO, ERROR, WARN, DEBUG)
   * @param {string} message - Log message
   * @param {Object} data - Additional data to log
   */
  writeLog(level, message, data = null) {
    const timestamp = this.getTimestamp();
    const logEntry = {
      timestamp,
      level,
      message,
      ...(data && { data })
    };

    const logString = `[${timestamp}] [${level}] ${message}${data ? ' | ' + JSON.stringify(data) : ''}\n`;

    // Write to file
    fs.appendFileSync(this.logFile, logString);

    // Also log to console with color
    this.consoleLog(level, message, data);
  }

  /**
   * Console log with color coding
   * @param {string} level - Log level
   * @param {string} message - Log message
   * @param {Object} data - Additional data
   */
  consoleLog(level, message, data = null) {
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
   * @param {string} message - Message to log
   * @param {Object} data - Additional data
   */
  info(message, data = null) {
    this.writeLog('INFO', message, data);
  }

  /**
   * Log success message
   * @param {string} message - Message to log
   * @param {Object} data - Additional data
   */
  success(message, data = null) {
    this.writeLog('SUCCESS', message, data);
  }

  /**
   * Log error message
   * @param {string} message - Message to log
   * @param {Object} data - Additional data
   */
  error(message, data = null) {
    this.writeLog('ERROR', message, data);
  }

  /**
   * Log warning message
   * @param {string} message - Message to log
   * @param {Object} data - Additional data
   */
  warn(message, data = null) {
    this.writeLog('WARN', message, data);
  }

  /**
   * Log debug message
   * @param {string} message - Message to log
   * @param {Object} data - Additional data
   */
  debug(message, data = null) {
    this.writeLog('DEBUG', message, data);
  }

  /**
   * Log test start
   * @param {string} testName - Name of the test
   */
  testStart(testName) {
    this.info(`🚀 TEST STARTED: ${testName}`);
  }

  /**
   * Log test end
   * @param {string} testName - Name of the test
   * @param {string} status - Test status (PASSED/FAILED)
   * @param {number} duration - Test duration in ms
   */
  testEnd(testName, status, duration = null) {
    const durationStr = duration ? ` (${duration}ms)` : '';
    if (status === 'PASSED') {
      this.success(`✅ TEST PASSED: ${testName}${durationStr}`);
    } else {
      this.error(`❌ TEST FAILED: ${testName}${durationStr}`);
    }
  }

  /**
   * Log test step
   * @param {string} stepName - Name of the step
   * @param {string} description - Step description
   */
  step(stepName, description = '') {
    this.info(`📍 STEP: ${stepName}${description ? ' - ' + description : ''}`);
  }

  /**
   * Log API request
   * @param {string} method - HTTP method
   * @param {string} url - Request URL
   * @param {Object} payload - Request payload
   */
  apiRequest(method, url, payload = null) {
    this.debug(`🌐 API REQUEST: ${method} ${url}`, payload);
  }

  /**
   * Log API response
   * @param {number} status - Response status code
   * @param {string} url - Request URL
   * @param {Object} data - Response data
   */
  apiResponse(status, url, data = null) {
    this.debug(`📡 API RESPONSE: ${status} ${url}`, data);
  }

  /**
   * Log screenshot taken
   * @param {string} path - Screenshot file path
   */
  screenshot(path) {
    this.info(`📸 Screenshot saved: ${path}`);
  }

  /**
   * Clear old log files (keep last N days)
   * @param {number} daysToKeep - Number of days to keep logs
   */
  cleanOldLogs(daysToKeep = 7) {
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
module.exports = new Logger();