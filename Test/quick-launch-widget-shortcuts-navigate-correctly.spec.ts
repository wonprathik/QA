// spec: specs/orangehrm-dashboard.md
// seed: Test/seed.spec.ts
import { test, expect } from '@playwright/test';

test.describe('OrangeHRM Dashboard', () => {
  test('Quick Launch Widget Shortcuts Navigate Correctly', async ({ page }) => {
    // Log in with valid credentials
    await page.goto('/web/index.php/auth/login');
    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('admin123');
    await page.locator('button[type="submit"]').click();
    await expect(page).toHaveURL(/\/dashboard\/index/);

    // 1. Locate the "Quick Launch" widget tiles.
    // Tile labels/titles are localized by the shared demo's server-side language
    // setting and have no href or data-testid, so the first tile is anchored by
    // its stable position in the widget (verified order: Assign Leave, Leave List,
    // Timesheets, Apply Leave, My Leave, My Timesheet).
    const quickLaunchTiles = page.locator('.orangehrm-quick-launch-card');
    await expect(quickLaunchTiles).toHaveCount(6);

    // 2. Click the "Assign Leave" tile (first tile)
    await quickLaunchTiles.nth(0).click();

    // 3. Verify navigation to the Leave Assign page
    await expect(page).toHaveURL(/\/leave\/assignLeave/);
  });
});
