// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts
import { expect, test } from '@playwright/test';
import { expectBackpackOnly, openCart, startBackpackCheckout, submitCheckoutInformation } from './cart';

test.use({ testIdAttribute: 'data-test' });

test.describe('Check out and place an order', () => {
  test('Cancel checkout and retain the cart (overview)', async ({ page }) => {
    // Sign in, add Backpack, and open checkout.
    await startBackpackCheckout(page);

    // Submit the checkout information, cancel at overview, and check the cart.
    await submitCheckoutInformation(page);
    await page.getByRole('button', { name: 'Cancel', exact: true }).click();
    await expect(page.getByTestId('title')).toHaveText('Products');
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
    await openCart(page);
    await expectBackpackOnly(page);
  });
});
