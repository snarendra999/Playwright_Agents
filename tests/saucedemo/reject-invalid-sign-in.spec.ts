// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '@playwright/test';
import { siteUrl } from './support';

const invalidSignIns = [
  { name: 'Missing credentials', username: '', password: '', error: 'Username is required' },
  {
    name: 'Incorrect password',
    username: 'standard_user',
    password: 'wrong_password',
    error: 'Username and password do not match any user in this service',
  },
  {
    name: 'Locked account',
    username: 'locked_out_user',
    password: 'secret_sauce',
    error: 'Sorry, this user has been locked out.',
  },
];

test.describe('Sign in', () => {
  test('Reject missing credentials, an incorrect password, and a locked account', async ({ browser }) => {
    for (const signIn of invalidSignIns) {
      await test.step(signIn.name, async () => {
        // Run each row in a fresh browser context.
        const context = await browser.newContext();
        try {
          // Open the site, enter the row’s credentials, and select Login.
          const page = await context.newPage();
          await page.goto(siteUrl);
          const login = page.getByRole('button', { name: 'Login', exact: true });
          await page.getByPlaceholder('Username').fill(signIn.username);
          await page.getByPlaceholder('Password').fill(signIn.password);
          await login.click();

          // Verify that the login form remains visible, inventory is unavailable, and the indicated error appears.
          await expect(page.getByRole('form', { name: 'Login' })).toBeVisible();
          await expect(page.getByText('Products', { exact: true })).toHaveCount(0);
          await expect(page.locator('[data-test="error"]')).toHaveText(`Epic sadface: ${signIn.error}`);
        } finally {
          await context.close();
        }
      });
    }
  });
});
