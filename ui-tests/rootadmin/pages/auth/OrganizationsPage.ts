// ------------------------- rootadmin/pages/auth/OrganizationsPage.ts -------------------------
import { Page, Locator, expect } from '@playwright/test';

export default class OrganizationPage {
  readonly page: Page;

  // Navigation
  readonly organizationMenu: Locator;
  readonly addOrganizationBtn: Locator;

  // Organization Inputs
  readonly companyNameInput: Locator;
  readonly emailInput: Locator;
  readonly phoneInput: Locator;
  readonly streetInput: Locator;
  readonly countryInput: Locator;
  readonly stateInput: Locator;
  readonly zipCodeInput: Locator;
  readonly createOrganizationBtn: Locator;

  // User Inputs
  readonly addUserBtn: Locator;
  readonly userFirstNameInput: Locator;
  readonly userLastNameInput: Locator;
  readonly userEmailInput: Locator;
  readonly createUserBtn: Locator;

  constructor(page: Page) {
    this.page = page;

    this.organizationMenu = page.locator('button:has-text("Organizations")');
    this.addOrganizationBtn = page.locator('button:has-text("Add Organization")');

    this.companyNameInput = page.locator('#add-company-name');
    this.emailInput = page.locator('#add-email');
    this.phoneInput = page.locator('#add-phone');
    this.streetInput = page.locator('#add-address');
    this.countryInput = page.locator('#add-country');
    this.stateInput = page.locator('#add-state');
    this.zipCodeInput = page.locator('#add-zipcode');
    this.createOrganizationBtn = page.locator('button:has-text("Create Organization")');

    this.addUserBtn = page.locator('button:has-text("Add User")');
    this.userFirstNameInput = page.locator('#user-first-name');
    this.userLastNameInput = page.locator('#user-last-name');
    this.userEmailInput = page.locator('#user-email');
    this.createUserBtn = page.locator('button:has-text("Create User")');
  }

  // ---------- Organization ----------
  async goToOrganizationPage() {
    await this.organizationMenu.click();
    await this.page.waitForLoadState('networkidle');
  }

  async clickAddOrganization() {
    await this.addOrganizationBtn.click();
    await expect(this.companyNameInput).toBeVisible();
  }

  async fillOrganizationDetails(data: {
    orgName: string;
    email: string;
    phone: string;
    street: string;
    country: string;
    state: string;
    zipCode: string;
  }) {
    await this.companyNameInput.fill(data.orgName);
    await this.emailInput.fill(data.email);
    await this.phoneInput.fill(data.phone);
    await this.streetInput.fill(data.street);
    await this.countryInput.fill(data.country);
    await this.stateInput.fill(data.state);
    await this.zipCodeInput.fill(data.zipCode);
  }

  async submitOrganization() {
    await this.createOrganizationBtn.click();
  }

  async verifyOrganizationCreated() {
    await expect(
      this.page.locator('text=Organization created successfully')
    ).toBeVisible({ timeout: 10000 });
  }

  async verifyOrganizationExists(orgName: string) {
    await expect(this.page.locator(`text=${orgName}`)).toBeVisible();
  }

  async selectOrganizationByName(orgName: string) {
    await this.page.locator(`text=${orgName}`).click();
  }

  async verifyOrganizationHeader(orgName: string) {
    await expect(this.page.locator(`h1:has-text("${orgName}")`)).toBeVisible();
  }

  // ---------- User ----------
  async clickAddUser() {
    await this.addUserBtn.click();
    await expect(this.userFirstNameInput).toBeVisible();
  }

  async fillUserDetails(data: {
    firstName: string;
    lastName: string;
    email: string;
  }) {
    await this.userFirstNameInput.fill(data.firstName);
    await this.userLastNameInput.fill(data.lastName);
    await this.userEmailInput.fill(data.email);
  }

  async submitUser() {
    await this.createUserBtn.click();
  }

  async verifyUserCreated(email: string) {
    await expect(this.page.locator(`text=${email}`)).toBeVisible({ timeout: 10000 });
  }
}
