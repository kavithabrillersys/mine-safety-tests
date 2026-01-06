// ------------------------- forms/pages/auth/msha5000Page.ts -------------------------
import { Page, Locator, expect } from '@playwright/test';

export default class msha5000Page {
  readonly page: Page;

  // Locators
  readonly serialNumberInput: Locator;
  readonly fullNameInput: Locator;
  readonly generateBtn: Locator;

  constructor(page: Page) {
    this.page = page;

    // Serial Number: narrow input with w-40 class
    this.serialNumberInput = page.locator('input.w-40.border.border-black');
    
    // Full Name: first w-full input (to avoid matching the date input)
    this.fullNameInput = page.locator('input.w-full.border.border-black').first();

    // Buttons
    this.generateBtn = page.locator('button:has-text("Generate PDF")');
  }

  async fillSerialNumber(serial: string) {
    await expect(this.serialNumberInput).toBeVisible({ timeout: 10000 });
    await this.serialNumberInput.click();
    await this.serialNumberInput.fill(serial);
    await expect(this.serialNumberInput).toHaveValue(serial);
    console.log(`✅ Serial number filled: ${serial}`);
  }

  async fillFullName(name: string) {
    await expect(this.fullNameInput).toBeVisible({ timeout: 10000 });
    await this.fullNameInput.click();
    await this.fullNameInput.fill(name);
    await expect(this.fullNameInput).toHaveValue(name);
    console.log(`✅ Full name filled: ${name}`);
  }

  async clickGenerate() {
    await expect(this.generateBtn).toBeVisible({ timeout: 10000 });
    await this.generateBtn.click();
  }
}