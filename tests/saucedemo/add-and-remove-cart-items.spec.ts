// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts
import { expect, test } from '@playwright/test';
import { backpack, bikeLight, expectBackpackOnly, openCart, productRow } from './cart';
import { signIn } from './support';

test.use({ testIdAttribute: 'data-test' });

test.describe('Add and remove cart items', () => {
  test('Add from both product views and remove items from the cart', async ({ page }) => {
    const badge = page.getByTestId('shopping-cart-badge');
    const backpackRow = productRow(page, backpack);
    const bikeLightRow = productRow(page, bikeLight);

    // Open Backpack, add it from its details, and verify the button and cart count.
    await signIn(page);
    const backpackPrice = await backpackRow.getByTestId('inventory-item-price').innerText();
    const bikeLightPrice = await bikeLightRow.getByTestId('inventory-item-price').innerText();
    await backpackRow.getByTestId('inventory-item-name').click();
    const backToProducts = page.getByRole('button', { name: 'Back to products', exact: true });
    await expect(backToProducts).toBeVisible();
    await page.getByRole('button', { name: 'Add to cart', exact: true }).click();
    await expect(page.getByRole('button', { name: 'Remove', exact: true })).toBeVisible();
    await expect(badge).toHaveText('1');

    // Return to the catalog, add Bike Light, and verify that the count is two.
    await backToProducts.click();
    await bikeLightRow.getByRole('button', { name: 'Add to cart', exact: true }).click();
    await expect(badge).toHaveText('2');

    // Open the cart and check both products, quantities, and prices.
    await openCart(page);
    await expect(page.getByTestId('inventory-item')).toHaveCount(2);
    await expect(backpackRow).toHaveCount(1);
    await expect(bikeLightRow).toHaveCount(1);
    await expect(backpackRow.getByTestId('item-quantity')).toHaveText('1');
    await expect(bikeLightRow.getByTestId('item-quantity')).toHaveText('1');
    await expect(backpackRow.getByTestId('inventory-item-price')).toHaveText(backpackPrice);
    await expect(bikeLightRow.getByTestId('inventory-item-price')).toHaveText(bikeLightPrice);

    // Remove Bike Light and verify that Backpack remains.
    await bikeLightRow.getByRole('button', { name: 'Remove', exact: true }).click();
    await expectBackpackOnly(page);
    await expect(badge).toHaveText('1');

    // Remove Backpack and verify that the cart and badge are empty.
    await backpackRow.getByRole('button', { name: 'Remove', exact: true }).click();
    await expect(page.getByTestId('inventory-item')).toHaveCount(0);
    await expect(badge).toBeHidden();

    // Continue shopping and verify that both products can be added again.
    await page.getByRole('button', { name: 'Continue Shopping', exact: true }).click();
    await expect(page.getByTestId('title')).toHaveText('Products');
    await expect(backpackRow.getByRole('button', { name: 'Add to cart', exact: true })).toBeVisible();
    await expect(bikeLightRow.getByRole('button', { name: 'Add to cart', exact: true })).toBeVisible();
  });
});
