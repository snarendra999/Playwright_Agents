// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '@playwright/test';
import { signIn } from './support';

test.describe('Browse and sort products', () => {
  test('Open a product and return to inventory', async ({ page }) => {
    // Sign in and note the name, description, and price for Sauce Labs Backpack.
    await signIn(page);
    const productName = 'Sauce Labs Backpack';
    const productCard = page.locator('[data-test="inventory-item"]').filter({ hasText: productName });
    const productLink = productCard.getByText(productName, { exact: true });
    const description = await productCard.locator('[data-test="inventory-item-desc"]').innerText();
    const price = await productCard.locator('[data-test="inventory-item-price"]').innerText();
    expect(description.trim()).not.toBe('');
    expect(price).toMatch(/^\$\d+\.\d{2}$/);

    // Select the product name. Verify the detail name, description, price, image, and Add to cart.
    await productLink.click();
    await expect(page.getByRole('button', { name: 'Back to products', exact: true })).toBeVisible();
    await expect(page.locator('[data-test="inventory-item-name"]')).toHaveText(productName);
    await expect(page.locator('[data-test="inventory-item-desc"]')).toHaveText(description);
    await expect(page.locator('[data-test="inventory-item-price"]')).toHaveText(price);
    await expect(page.getByRole('img', { name: productName, exact: true })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Add to cart', exact: true })).toBeVisible();

    // Select Back to products. Verify that the Products view and sort control are visible again.
    await page.getByRole('button', { name: 'Back to products', exact: true }).click();
    await expect(page.getByText('Products', { exact: true })).toBeVisible();
    await expect(page.getByRole('combobox', { name: 'Sort products' })).toBeVisible();
  });
});
