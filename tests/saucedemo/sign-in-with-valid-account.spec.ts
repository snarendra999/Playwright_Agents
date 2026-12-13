// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '@playwright/test';
import { siteUrl } from './support';

test.describe('Sign in', () => {
  test('Sign in with a valid account', async ({ page }) => {
    // Open the site. Verify that Username, Password, and Login are visible.
    await page.goto(siteUrl);
    const username = page.getByPlaceholder('Username');
    const password = page.getByPlaceholder('Password');
    const login = page.getByRole('button', { name: 'Login', exact: true });
    await expect(username).toBeVisible();
    await expect(password).toBeVisible();
    await expect(login).toBeVisible();

    // Enter the standard credentials and select Login. Verify that inventory opens, Products is visible, and the cart is empty.
    await username.fill('standard_user');
    await password.fill('secret_sauce');
    await login.click();
    await expect(page).toHaveURL(new URL('/inventory.html', siteUrl).href);
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Cart, empty' })).toBeVisible();
  });
});
