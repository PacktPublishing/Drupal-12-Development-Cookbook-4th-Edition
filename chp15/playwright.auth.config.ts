import { defineConfig, devices } from '@playwright/test';
import baseConfig from './playwright.config';

const authFile = 'tests/playwright/.auth/user.json';

// Logs in once in the setup project, then starts every test already logged in.
// Run it with: npx playwright test --config=playwright.auth.config.ts
export default defineConfig({
  ...baseConfig,
  projects: [
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
    },
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], storageState: authFile },
      dependencies: ['setup'],
      // These specs log in themselves, so they need a logged-out browser.
      testIgnore: [/drupal-login\.spec\.ts/, /content-listing\.spec\.ts/],
    },
  ],
});
