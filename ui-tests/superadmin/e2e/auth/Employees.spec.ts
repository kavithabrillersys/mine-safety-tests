import { test } from '@playwright/test';
import EmployeesPage from '../../pages/auth/EmployeesPage';
import LoginPage from '../../pages/auth/LoginPage';
import TestHelpers from '../../../utils/testHelpers';

test.describe('Employees Management', () => {
  let employees: EmployeesPage;
  let login: LoginPage;

  test.beforeEach(async ({ page }) => {
    employees = new EmployeesPage(page);
    login = new LoginPage(page);

    // Super Admin Login
    await login.navigate();
    await login.loginSuccess(
      TestHelpers.getEnv('SUPER_ADMIN_EMAIL'),
      TestHelpers.getEnv('SUPER_ADMIN_PASSWORD')
    );
  });

  test('TC_EMP_001: Add a new Employee', async () => {
    await employees.goToEmployeesSection();
    await employees.openAddEmployeeDialog();

    const timestamp = Date.now();
    const date = new Date();
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const firstName = 'John';
    const lastName = `Smith${monthNames[date.getMonth()]}`; // ✅ Only letters - month name only
    const email = `johnSmith${timestamp}@example.com`;
    const siteValue = '121645de-070d-4312-8b65-c3e613a44fef';

    await employees.addEmployee(firstName, lastName, email, siteValue);
  });
});