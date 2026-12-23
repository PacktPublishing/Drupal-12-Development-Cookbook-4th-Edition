import { test as setup, expect } from '@playwright/test';

const authFile = 'tests/playwright/.auth/user.json';

const username = process.env.DRUPAL_TEST_USERNAME;
const password = process.env.DRUPAL_TEST_PASSWORD;
if (!username || !password) {
  throw new Error('Set DRUPAL_TEST_USERNAME and DRUPAL_TEST_PASSWORD');
}

setup('authenticate', async ({ page }) => {
  await page.goto('/user/login');
  await page.getByLabel('Username').fill(username);
  await page.getByLabel('Password').fill(password);
  await page.getByRole('button', { name: 'Log in' }).click();
  await expect(page).toHaveURL(url => /\/user\/\d+\/?$/.test(url.pathname));
  await page.context().storageState({ path: authFile });
});
