// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '@playwright/test';
import { signIn, siteUrl } from './support';

test.describe('Sign out', () => {
  test('End the shopping session', async ({ page }) => {
    // Sign in, open the navigation menu, and select Logout. Verify that the login form is visible.
    await signIn(page);
    await page.getByRole('button', { name: 'Open Menu', exact: true }).click();
    await page.locator('[data-test="logout-sidebar-link"]').click();
    const loginForm = page.getByRole('form', { name: 'Login' });
    await expect(loginForm).toBeVisible();

    // Navigate to inventory in the same context. Verify that login is required and product controls are unavailable.
    await page.goto(new URL('/inventory.html', siteUrl).href);
    await expect(loginForm).toBeVisible();
    await expect(page.locator('[data-test="error"]')).toHaveText(
      "Epic sadface: You can only access '/inventory.html' when you are logged in.",
    );
    await expect(page.getByRole('combobox', { name: 'Sort products' })).toHaveCount(0);
    await expect(page.getByRole('button', { name: 'Add to cart', exact: true })).toHaveCount(0);
  });
});
