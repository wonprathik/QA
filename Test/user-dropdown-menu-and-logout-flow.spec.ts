// spec: specs/orangehrm-dashboard.md
// seed: Test/seed.spec.ts
import { test, expect } from '@playwright/test';

test.describe('OrangeHRM Dashboard', () => {
  test('User Dropdown Menu and Logout Flow', async ({ page }) => {
    // Log in with valid credentials
    await page.goto('/web/index.php/auth/login');
    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('admin123');
    await page.locator('button[type="submit"]').click();
    await expect(page).toHaveURL(/\/dashboard\/index/);

    // 1. Click the top-right user avatar/name dropdown
    await page.locator('.oxd-userdropdown-tab').click();

    // 2. Verify options are visible.
    // Menu item labels are localized by the shared demo's server-side language
    // setting; each pattern accepts both the English and observed Chinese text.
    const options: Record<string, RegExp> = {
      About: /^(About|关于)$/,
      Support: /^Support$/,
      'Change Password': /^(Change Password|更改密码)$/,
      Logout: /^(Logout|登出)$/,
    };
    for (const pattern of Object.values(options)) {
      await expect(page.getByRole('menuitem', { name: pattern })).toBeVisible();
    }

    // 3. Click "Logout"
    await page.getByRole('menuitem', { name: options.Logout }).click();

    // Expected: redirected to login page; session invalidated.
    await expect(page).toHaveURL(/\/auth\/login/);
    await page.goBack();
    await expect(page).toHaveURL(/\/auth\/login/);
  });
});
