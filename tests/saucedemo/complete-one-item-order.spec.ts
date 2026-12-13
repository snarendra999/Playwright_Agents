// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts
import { expect, test, type Locator } from '@playwright/test';
import { backpack, expectBackpackOnly, openCart, productRow, startBackpackCheckout, submitCheckoutInformation } from './cart';

test.use({ testIdAttribute: 'data-test' });

async function readCents(label: Locator) {
  const text = await label.innerText();
  const amount = text.match(/\$(\d+)\.(\d{2})$/);
  if (!amount) {
    throw new Error(`Expected a dollar amount in "${text}"`);
  }
  return Number(amount[1]) * 100 + Number(amount[2]);
}

test.describe('Check out and place an order', () => {
  test('Review and complete a one-item order', async ({ page }) => {
    // Sign in, add Backpack, and open the checkout information form.
    await startBackpackCheckout(page);

    // Enter the shopper's information and continue to the order overview.
    await submitCheckoutInformation(page);

    // Verify the order item, payment and shipping information, and totals.
    await expectBackpackOnly(page);
    await expect(productRow(page, backpack).getByTestId('inventory-item-price')).toHaveText('$29.99');
    await expect(page.getByText('Payment Information:', { exact: true })).toBeVisible();
    await expect(page.getByTestId('payment-info-value')).toHaveText('SauceCard #31337');
    await expect(page.getByText('Shipping Information:', { exact: true })).toBeVisible();
    await expect(page.getByTestId('shipping-info-value')).toHaveText('Free Pony Express Delivery!');

    const subtotal = page.getByTestId('subtotal-label');
    const tax = page.getByTestId('tax-label');
    const total = page.getByTestId('total-label');
    await expect(subtotal).toHaveText('Item total: $29.99');
    await expect(tax).toHaveText('Tax: $2.40');
    await expect(total).toHaveText('Total: $32.39');
    expect(await readCents(subtotal) + await readCents(tax)).toBe(await readCents(total));

    // Finish and verify the order confirmation.
    await page.getByRole('button', { name: 'Finish', exact: true }).click();
    await expect(page.getByTestId('title')).toHaveText('Checkout: Complete!');
    await expect(page.getByRole('heading', { name: 'Thank you for your order!', exact: true })).toBeVisible();

    // Return to inventory and verify that the cart is empty.
    await page.getByRole('button', { name: 'Back Home', exact: true }).click();
    await expect(page.getByTestId('title')).toHaveText('Products');
    await expect(page.getByTestId('shopping-cart-badge')).toBeHidden();
    await openCart(page);
    await expect(page.getByTestId('inventory-item')).toHaveCount(0);
  });
});
