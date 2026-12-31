import { test, expect } from '@playwright/test';

// Every build must pass this: the built app opens in a real browser with no errors
// and something on screen. Story-specific checks go in their own files in e2e/.
test('the app loads at phone size with no errors', async ({ page }) => {
  const problems: string[] = [];
  page.on('pageerror', (e) => problems.push(`page error: ${e.message}`));
  page.on('console', (m) => {
    if (m.type() === 'error') problems.push(`console error: ${m.text()}`);
  });

  await page.goto('/');
  await expect(page.locator('body')).not.toBeEmpty();
  await expect(page.locator('#app, #root, main, body > div').first()).toBeVisible();

  await page.screenshot({ path: 'e2e-screenshots/home.png', fullPage: true });
  expect(problems).toEqual([]);
});
