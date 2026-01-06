import { Page, Locator, expect } from '@playwright/test';

export default class SitesPage {
  readonly page: Page;
  readonly sitesBtn: Locator;
  readonly addSiteBtn: Locator;
  readonly siteNameInput: Locator;
  readonly locationInput: Locator;
  readonly createSiteBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.sitesBtn = page.locator('button:has-text("Sites")');
    this.addSiteBtn = page.locator('button:has-text("Add Site")');
    this.siteNameInput = page.locator('#siteName');
    this.locationInput = page.locator('#location');
    this.createSiteBtn = page.locator('div.bg-gray-50 >> button:has-text("Create Site")');
  }

  async goToSitesSection() {
    await this.sitesBtn.click();
  }

  async openAddSiteDialog() {
    await this.addSiteBtn.click();
    await expect(this.siteNameInput).toBeVisible();
    await expect(this.locationInput).toBeVisible();
  }

  async addSite(siteName: string, location: string) {
    await this.siteNameInput.fill(siteName);
    await this.locationInput.fill(location);
    await this.createSiteBtn.click();
    // Wait for the new site to appear in the table
    await expect(this.page.locator(`text=${siteName}`)).toBeVisible({ timeout: 10000 });
  }
}
