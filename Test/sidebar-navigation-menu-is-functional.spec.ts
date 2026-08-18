// spec: specs/orangehrm-dashboard.md
// seed: Test/seed.spec.ts
import { test, expect } from '@playwright/test';

test.describe('OrangeHRM Dashboard', () => {
  test('Sidebar Navigation Menu Is Present and Functional', async ({ page }) => {
    // Log in with valid credentials
    await page.goto('/web/index.php/auth/login');
    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('admin123');
    await page.locator('button[type="submit"]').click();
    await expect(page).toHaveURL(/\/dashboard\/index/);

    // 1. Verify the left sidebar lists top-level modules.
    // Menu labels are localized by the shared demo's server-side language setting,
    // so each module is anchored on its stable route `href` instead of visible text.
    const modules: Record<string, string> = {
      Admin: '/web/index.php/admin/viewAdminModule',
      PIM: '/web/index.php/pim/viewPimModule',
      Leave: '/web/index.php/leave/viewLeaveModule',
      Time: '/web/index.php/time/viewTimeModule',
      Recruitment: '/web/index.php/recruitment/viewRecruitmentModule',
      'My Info': '/web/index.php/pim/viewMyDetails',
      Performance: '/web/index.php/performance/viewPerformanceModule',
      Dashboard: '/web/index.php/dashboard/index',
      Directory: '/web/index.php/directory/viewDirectory',
      Maintenance: '/web/index.php/maintenance/viewMaintenanceModule',
      Claim: '/web/index.php/claim/viewClaimModule',
      Buzz: '/web/index.php/buzz/viewBuzz',
    };
    for (const href of Object.values(modules)) {
      await expect(page.locator(`.oxd-main-menu-item[href="${href}"]`)).toBeVisible();
    }

    // 2. Click "PIM"
    await page.locator(`.oxd-main-menu-item[href="${modules.PIM}"]`).click();

    // 3. Verify navigation
    await expect(page).toHaveURL(/\/pim\//);

    // 4. Click "Dashboard" to return
    await page.locator(`.oxd-main-menu-item[href="${modules.Dashboard}"]`).click();
    await expect(page).toHaveURL(/\/dashboard\/index/);
    await expect(page.locator('.oxd-topbar-header-breadcrumb-module')).toBeVisible();
  });
});
