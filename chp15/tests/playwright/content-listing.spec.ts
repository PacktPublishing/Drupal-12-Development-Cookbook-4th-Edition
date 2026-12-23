import { test, expect } from '@playwright/test';

const username = process.env.DRUPAL_TEST_USERNAME;
const password = process.env.DRUPAL_TEST_PASSWORD;
if (!username || !password) {
  throw new Error('Set DRUPAL_TEST_USERNAME and DRUPAL_TEST_PASSWORD');
}

// Shared setup: every test in this file starts logged in as the admin user.
// Moving the login into a beforeEach hook keeps the individual tests focused
// on what they are actually asserting.
test.beforeEach(async ({ page }) => {
  await page.goto('/user/login');
  await page.getByLabel('Username').fill(username);
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page).toHaveURL(url => /\/user\/\d+\/?$/.test(url.pathname));
});

test.describe('Content administration listing', () => {

  test('the content overview page loads', async ({ page }) => {
    await page.goto('/admin/content');
    await expect(page.locator('h1')).toContainText('Content');
    // The content table is present.
    await expect(page.locator('table.views-table')).toBeVisible();
  });

  test('the content type filter narrows the listing', async ({ page }) => {
    await page.goto('/admin/content');

    // Drive the "Content type" <select> filter with selectOption(), then
    // submit the exposed filter form.
    await page.getByLabel('Content type').selectOption('page');
    await page.getByRole('button', { name: 'Filter' }).click();

    // The listing reloads with the type filter applied.
    await expect(page).toHaveURL(/type=page/);
    await expect(page.locator('h1')).toContainText('Content');
  });

});
