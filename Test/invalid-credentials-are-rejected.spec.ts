// spec: specs/orangehrm-dashboard.md
// seed: Test/seed.spec.ts
import { test, expect } from '@playwright/test';

test.describe('OrangeHRM Dashboard', () => {
  test('Invalid Credentials Are Rejected', async ({ page }) => {
    // 1. Navigate to the login page
    await page.goto('/web/index.php/auth/login');

    // 2. Enter an invalid username and password
    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('wrong-password');

    // 3. Click "Login"
    await page.locator('button[type="submit"]').click();

    // Expected: stays on login page, "Invalid credentials" alert shown, dashboard never reached.
    // Verified this alert text is hardcoded/untranslated even under a non-English locale.
    await expect(page).toHaveURL(/\/auth\/login/);
    await expect(page.getByText('Invalid credentials')).toBeVisible();
  });
});
