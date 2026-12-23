import { test, expect } from '@playwright/test';

const username = process.env.DRUPAL_TEST_USERNAME;
const password = process.env.DRUPAL_TEST_PASSWORD;
if (!username || !password) {
  throw new Error('Set DRUPAL_TEST_USERNAME and DRUPAL_TEST_PASSWORD');
}

test.describe('Drupal authentication', () => {

  test('user can log in and access the admin dashboard', async ({ page }) => {
    await page.goto('/user/login');
    await page.getByLabel('Username').fill(username);
    await page.getByLabel('Password').fill(password);
    await page.getByRole('button', { name: 'Log in' }).click();
    await expect(page).toHaveURL(url => /\/user\/\d+\/?$/.test(url.pathname));
    await page.goto('/admin/content');
    await expect(page.locator('h1')).toContainText('Content');
  });

  test('user can create a new page node', async ({ page }) => {
    await page.goto('/user/login');
    await page.getByLabel('Username').fill(username);
    await page.getByLabel('Password').fill(password);
    await page.getByRole('button', { name: 'Log in' }).click();
    await page.goto('/node/add/page');
    await page.getByLabel('Title', { exact: true }).fill('Playwright Test Page');
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.locator('h1')).toContainText('Playwright Test Page');
    await expect(page.locator('.messages--status')).toBeVisible();
  });

});

