// spec: specs/orangehrm-dashboard.md
// seed: Test/seed.spec.ts
import { test, expect } from '@playwright/test';

test.describe('OrangeHRM Dashboard', () => {
  test('Core Dashboard Widgets Render', async ({ page }) => {
    // 1. Log in with valid credentials
    await page.goto('/web/index.php/auth/login');
    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('admin123');
    await page.locator('button[type="submit"]').click();

    // 2. Land on the dashboard
    await expect(page).toHaveURL(/\/dashboard\/index/);

    // Expected: all core widgets are visible.
    // Widget header text is verified hardcoded/untranslated regardless of locale.
    const widgetTitles = [
      'Time at Work',
      'My Actions',
      'Quick Launch',
      'Buzz Latest Posts',
      'Employees on Leave Today',
      'Employee Distribution by Sub Unit',
      'Employee Distribution by Location',
    ];
    for (const title of widgetTitles) {
      await expect(page.getByText(title, { exact: true })).toBeVisible();
    }
    await expect(page.locator('.orangehrm-dashboard-widget-header')).toHaveCount(widgetTitles.length);
  });
});
