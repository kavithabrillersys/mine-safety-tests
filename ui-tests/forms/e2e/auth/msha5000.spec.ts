// ------------------------- forms/e2e/auth/msha5000.spec.ts -------------------------
import { test, expect } from '@playwright/test';
import msha5000Page from '../../pages/auth/msha5000Page';
import LoginPage from '../../../rootadmin/pages/auth/LoginPage';
import TestHelpers from '../../../utils/testHelpers';
import path from 'path';
import fs from 'fs';
import { PDFParse } from 'pdf-parse';

test.describe('MSHA Form 5000 – PDF Generation', () => {
  let login: LoginPage;
  let form: msha5000Page;

  test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    form = new msha5000Page(page);

    await test.step('Login as rootadmin', async () => {
      await page.goto(TestHelpers.getEnv('BASE_URL'));
      await login.loginSuccess(
        TestHelpers.getEnv('ROOT_ADMIN_EMAIL'),
        TestHelpers.getEnv('ROOT_ADMIN_PASSWORD')
      );
    });
  });

  test('Generate PDF with valid inputs', async ({ page }) => {
    const timestamp = Date.now();
    const serialNumber = `SN-${timestamp}`;
    const fullName = `Test User ${timestamp}`;

    await test.step('Select MSHA Form 5000 and click Fill', async () => {
      const formsMenu = page.locator('text=Forms');
      await expect(formsMenu).toBeVisible({ timeout: 10000 });
      await formsMenu.click();

      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(500);

      const allFillButtons = page.locator('button:has-text("Fill")');
      const count = await allFillButtons.count();
      console.log(`Found ${count} Fill buttons`);

      await allFillButtons.first().click();

      await page.waitForLoadState('networkidle');
      await page.waitForSelector('input.w-40.border.border-black', { 
        state: 'visible', 
        timeout: 10000 
      });
      await page.waitForTimeout(500);
    });

    await test.step('Fill the MSHA Form 5000', async () => {
      await form.fillSerialNumber(serialNumber);
      await form.fillFullName(fullName);
    });

    // Directory where PDFs are saved
const downloadsDir = path.join(__dirname, '../../downloads');

// Delete old PDF files
if (fs.existsSync(downloadsDir)) {
  const files = fs.readdirSync(downloadsDir);
  files.forEach(file => {
    if (file.endsWith('.pdf')) {
      fs.unlinkSync(path.join(downloadsDir, file));
      console.log(`Deleted old PDF: ${file}`);
    }
  });
} else {
  fs.mkdirSync(downloadsDir, { recursive: true });
}

    await test.step('Generate PDF and verify download', async () => {
      const downloadsDir = path.join(__dirname, '../../downloads');
      if (!fs.existsSync(downloadsDir)) {
        fs.mkdirSync(downloadsDir, { recursive: true });
      }

      const pdfFileName = `MSHA_5000_${timestamp}.pdf`;
      const pdfPath = path.join(downloadsDir, pdfFileName);

      const [download] = await Promise.all([
        page.waitForEvent('download'),
        form.clickGenerate(),
      ]);

      await download.saveAs(pdfPath);
      console.log('✅ PDF downloaded to:', pdfPath);

      expect(fs.existsSync(pdfPath)).toBeTruthy();

      const stats = fs.statSync(pdfPath);
      expect(stats.size).toBeGreaterThan(0);
      console.log(`✅ PDF file size: ${stats.size} bytes`);

      // Parse and verify PDF content using dynamic import
      //const pdfParse = (await import('pdf-parse')).default;
      //const dataBuffer = fs.readFileSync(pdfPath);
      //const pdfData = await pdfParse(dataBuffer);

      //expect(pdfData.text).toContain(serialNumber);
      //expect(pdfData.text).toContain(fullName);
      //console.log('✅ PDF content verified');
    });
  });
});