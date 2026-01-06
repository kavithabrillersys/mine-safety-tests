import { test } from '@playwright/test';
import SitesPage from '../../pages/auth/SitesPage';
import LoginPage from '../../pages/auth/LoginPage';
import TestHelpers from '../../../utils/testHelpers';

test.describe('Sites Management', () => {
  let sites: SitesPage;
  let login: LoginPage;

  test.beforeEach(async ({ page }) => {
    sites = new SitesPage(page);
    login = new LoginPage(page);

    // Super Admin Login
    await login.navigate();
    await login.loginSuccess(
      TestHelpers.getEnv('SUPER_ADMIN_EMAIL'),
      TestHelpers.getEnv('SUPER_ADMIN_PASSWORD')
    );
  });

  test('TC_SITE_001: Add a new site', async () => {
    await sites.goToSitesSection();
    await sites.openAddSiteDialog();

    const siteName = `Test Site_${Date.now()}`;
    await sites.addSite(siteName, 'Test Location');
  });
});
