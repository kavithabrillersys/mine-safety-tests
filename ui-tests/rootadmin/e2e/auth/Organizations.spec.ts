// ------------------------- rootadmin/e2e/auth/Organizations.spec.ts -------------------------
import { test } from '@playwright/test';
import LoginPage from '../../pages/auth/LoginPage';
import TestHelpers from '../../../utils/testHelpers';
import OrganizationPage from '../../pages/auth/OrganizationsPage';

test.describe('Root Admin – Organization Management', () => {
  let login: LoginPage;
  let organization: OrganizationPage;

  test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
    organization = new OrganizationPage(page);

    await test.step('Login as Root Admin', async () => {
      await login.navigate();
      await login.loginSuccess(
        TestHelpers.getEnv('ROOT_ADMIN_EMAIL'),
        TestHelpers.getEnv('ROOT_ADMIN_PASSWORD')
      );
    });
  });

  test('TC_ORG_001: Create organization and add user under it', async () => {
    const timestamp = Date.now();
    const orgName = `Auto Org ${timestamp}`;
    const orgEmail = `org${timestamp}@test.com`;

    console.log(`🏢 Organization to be created: ${orgName}`);

    // -------- Create Organization --------
    await test.step('Create new organization', async () => {
      await organization.goToOrganizationPage();
      await organization.clickAddOrganization();

      await organization.fillOrganizationDetails({
        orgName,
        email: orgEmail,
        phone: '9876543210',
        street: '123 Main Street',
        country: 'IN',
        state: 'MH',
        zipCode: '400001',
      });

      await organization.submitOrganization();
      await organization.verifyOrganizationCreated();
      await organization.verifyOrganizationExists(orgName);
    });

    console.log(`✅ Organization created successfully: ${orgName}`);

    // -------- Select Organization --------
    await test.step('Select created organization', async () => {
      await organization.selectOrganizationByName(orgName);
    });

    // -------- Create User --------
    const firstName = 'Rohit';
    const lastName = 'Sharma';
    const userEmail = `rohit.sharma${timestamp}@test.com`;

    console.log(`👤 Creating user under organization: ${orgName}`);
    console.log(`📧 User Email: ${userEmail}`);

    await test.step('Create user under organization', async () => {
      await organization.clickAddUser();

      await organization.fillUserDetails({
        firstName,
        lastName,
        email: userEmail,
      });

      await organization.submitUser();
      await organization.verifyUserCreated(userEmail);
    });

    console.log(`✅ User created successfully under ${orgName}`);
  });
});
