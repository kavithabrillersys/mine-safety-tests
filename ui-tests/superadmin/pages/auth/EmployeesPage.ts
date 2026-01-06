import { Page, Locator, expect } from '@playwright/test';

export default class EmployeesPage {
  readonly page: Page;

  // Buttons & Inputs
  readonly employeesBtn: Locator;
  readonly addEmployeeBtn: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly emailInput: Locator;
  readonly siteDropdown: Locator;
  readonly saveBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.employeesBtn = page.locator('button:has-text("Employees")');
    this.addEmployeeBtn = page.locator('button:has-text("Add Employee")').first();
    this.firstNameInput = page.locator('#firstName');
    this.lastNameInput = page.locator('#lastName');
    this.emailInput = page.locator('#email');
    this.siteDropdown = page.locator('#site');
    
    // Target the yellow save button inside the dialog using class
    this.saveBtn = page.locator('button.bg-yellow-500:has-text("Add Employee")');
  }

  async goToEmployeesSection() {
    await this.employeesBtn.click();
    await this.page.waitForLoadState('networkidle');
  }

  async openAddEmployeeDialog() {
    await expect(this.addEmployeeBtn).toBeVisible({ timeout: 10000 });
    await this.addEmployeeBtn.click();
    
    // Wait for dialog to appear
    await expect(this.page.locator('text=Add New Employee')).toBeVisible({ timeout: 5000 });
    await expect(this.firstNameInput).toBeVisible();
    await expect(this.lastNameInput).toBeVisible();
    await expect(this.emailInput).toBeVisible();
  }

  async addEmployee(
    firstName: string,
    lastName: string,
    email: string,
    siteValue?: string
  ) {
    await this.firstNameInput.click();
    await this.firstNameInput.fill(firstName);
    
    await this.lastNameInput.click();
    await this.lastNameInput.fill(lastName);
    
    await this.emailInput.click();
    await this.emailInput.fill(email);

    // Select Employee role
    await this.page.locator('label:has(span:text("Employee"))').click();

    // Select site if provided
    if (siteValue) {
      await this.siteDropdown.selectOption(siteValue);
    }

    // Wait for button to be enabled and visible
    await expect(this.saveBtn).toBeVisible({ timeout: 5000 });
    await expect(this.saveBtn).toBeEnabled({ timeout: 5000 });
    
    // Save employee
    await this.saveBtn.click();

    // Wait for dialog to close
    await expect(this.page.locator('text=Add New Employee')).toBeHidden({ timeout: 10000 });

    // Verify employee appears in the table
   /* await expect(
      this.page.locator(`text=${firstName} ${lastName}`)
    ).toBeVisible({ timeout: 10000 });
    
    console.log(`✅ Employee added: ${firstName} ${lastName}`);*/
  }
}