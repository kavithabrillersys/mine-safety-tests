import { defineConfig, devices } from '@playwright/test';
import * as dotenv from 'dotenv';
import * as path from 'path';

dotenv.config({ path: path.resolve(process.cwd(), '.env') });

export default defineConfig({
  testDir: '.', // Root folder
  timeout: 30 * 1000,
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,

  reporter: [
    ['html', { outputFolder: 'reports/html-report' }],
    ['json', { outputFile: 'reports/test-results.json' }],
    ['list'],
  ],

  use: {
    baseURL: process.env.BASE_URL || 'https://brillersys.net/minesafety',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,
  },

  projects: [
    // ------------------- UI Tests -------------------
    {
      name: 'ui-tests',
      testMatch: ['ui-tests/**/*.spec.ts'],
      use: {
        ...devices['Desktop Chrome'],
        headless: false,
        launchOptions: { slowMo: 1000 },
      },
    },

    // Root Admin – Organization
    {
      name: 'org',
      testMatch: ['**/rootadmin/e2e/auth/Organizations.spec.ts'],
      use: {
        ...devices['Desktop Chrome'],
        headless: false,
        launchOptions: { slowMo: 1000 },
      },
    },

    // Root Admin – Login
    {
      name: 'login',
      testMatch: ['**/rootadmin/e2e/auth/login.spec.ts'],
      use: {
        ...devices['Desktop Chrome'],
        headless: false,
        launchOptions: { slowMo: 1000 },
      },
    },

    // Root Admin – All root tests
    {
      name: 'root',
      testMatch: ['**/rootadmin/e2e/auth/**/*.spec.ts'],
      use: {
        ...devices['Desktop Chrome'],
        headless: false,
        launchOptions: { slowMo: 1000 },
      },
    },

    // Super Admin – All super tests
    {
      name: 'super',
      testMatch: ['**/superadmin/e2e/auth/**/*.spec.ts'],
      use: {
        ...devices['Desktop Chrome'],
        headless: false,
        launchOptions: { slowMo: 1000 },
      },
    },

    // Super Admin – Sites
    {
      name: 'site',
      testMatch: ['**/superadmin/e2e/auth/**/sites.spec.ts'],
      use: {
        ...devices['Desktop Chrome'],
        headless: false,
        launchOptions: { slowMo: 1000 },
      },
    },


     {
      name: 'employees',
      testMatch: ['**/superadmin/e2e/auth/**/Employees.spec.ts'],
      use: {
        ...devices['Desktop Chrome'],
        headless: false,
        launchOptions: { slowMo: 1000 },
      },
    },
    // Forms – MSHA 5000
    {
      name: 'forms',
      testMatch: ['**/forms/e2e/auth/msha5000.spec.ts'],
      use: {
        ...devices['Desktop Chrome'],
        headless: false,
        launchOptions: { slowMo: 1000 },
      },
    },

    // ------------------- API Tests -------------------
    {
      name: 'api-tests',
      testMatch: ['api-tests/**/*.spec.ts'],
      use: {
        baseURL: process.env.API_BASE_URL,
        extraHTTPHeaders: {
          'Authorization': `Bearer ${process.env.API_TOKEN}`,
        },
      },
    },
  ],

  // Future browser projects (can uncomment later)
  /*
  {
    name: 'chromium',
    use: { ...devices['Desktop Chrome'] },
  },
  {
    name: 'firefox',
    use: { ...devices['Desktop Firefox'] },
  },
  {
    name: 'webkit',
    use: { ...devices['Desktop Safari'] },
  },
  */
});
