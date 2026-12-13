// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts
import { expect, test } from '@playwright/test';
import { expectBackpackOnly, startBackpackCheckout } from './cart';

test.use({ testIdAttribute: 'data-test' });

test.describe('Check out and place an order', () => {
  test('Cancel checkout and retain the cart (information)', async ({ page }) => {
    // Sign in, add Backpack, and open checkout.
    await startBackpackCheckout(page);

    // Cancel on the information page and verify that the cart retains Backpack.
    await page.getByRole('button', { name: 'Cancel', exact: true }).click();
    await expect(page.getByTestId('title')).toHaveText('Your Cart');
    await expectBackpackOnly(page);
  });
});
