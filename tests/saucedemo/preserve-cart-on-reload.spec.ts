// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts
import { expect, test } from '@playwright/test';
import { backpack, expectBackpackOnly, openCart, productRow } from './cart';
import { signIn } from './support';

test.use({ testIdAttribute: 'data-test' });

test.describe('Add and remove cart items', () => {
  test('Preserve the cart when the inventory reloads', async ({ page }) => {
    // Sign in and add Backpack from inventory.
    await signIn(page);
    const backpackRow = productRow(page, backpack);
    await backpackRow.getByRole('button', { name: 'Add to cart', exact: true }).click();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

    // Reload and verify that the Remove button and cart badge persist.
    await page.reload();
    await expect(backpackRow.getByRole('button', { name: 'Remove', exact: true })).toBeVisible();
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

    // Open the cart and check for one Backpack at quantity one.
    await openCart(page);
    await expectBackpackOnly(page);
  });
});
