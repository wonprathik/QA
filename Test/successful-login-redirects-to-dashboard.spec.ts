// spec: specs/orangehrm-dashboard.md
// seed: Test/seed.spec.ts
import { test, expect } from '@playwright/test';

test.describe('OrangeHRM Dashboard', () => {
  test('Successful Login Redirects to Dashboard', async ({ page }) => {
    // 1. Navigate to the login page
    await page.goto('/web/index.php/auth/login');

    // 2. Enter valid username and password
    // Login field labels are localized by this shared demo's server-side language
    // setting (observed switching between English/Chinese); the `name` attribute
    // stays stable regardless, so we anchor on that instead of the visible label.
    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('admin123');

    // 3. Click "Login"
    await page.locator('button[type="submit"]').click();

    // Expected: URL changes to dashboard and the breadcrumb header renders.
    await expect(page).toHaveURL(/\/dashboard\/index/);
    await expect(page.locator('.oxd-topbar-header-breadcrumb-module')).toBeVisible();
    await expect(page.locator('.oxd-alert--error')).toHaveCount(0);
  });
});
