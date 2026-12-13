// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts
import { expect, test } from '@playwright/test';
import { expectBackpackOnly, startBackpackCheckout } from './cart';

test.use({ testIdAttribute: 'data-test' });

test.describe('Check out and place an order', () => {
  test('Require all three checkout fields', async ({ page }) => {
    // Sign in, add Backpack, and open checkout.
    await startBackpackCheckout(page);
    const continueButton = page.getByRole('button', { name: 'Continue', exact: true });
    const firstName = page.getByRole('textbox', { name: 'First Name', exact: true });
    const lastName = page.getByRole('textbox', { name: 'Last Name', exact: true });
    const postalCode = page.getByRole('textbox', { name: 'Zip/Postal Code', exact: true });
    const error = page.getByTestId('error');

    // Submit the empty form and verify the first-name error.
    await continueButton.click();
    await expect(error).toHaveText('Error: First Name is required');
    await expect(page.getByTestId('title')).toHaveText('Checkout: Your Information');

    // Enter a first name and verify the last-name error.
    await firstName.fill('Alex');
    await continueButton.click();
    await expect(error).toHaveText('Error: Last Name is required');

    // Enter a last name and verify the postal-code error and retained names.
    await lastName.fill('Rivera');
    await continueButton.click();
    await expect(error).toHaveText('Error: Postal Code is required');
    await expect(firstName).toHaveValue('Alex');
    await expect(lastName).toHaveValue('Rivera');

    // Enter the postal code and verify Backpack appears in the overview.
    await postalCode.fill('12345');
    await continueButton.click();
    await expect(page.getByTestId('title')).toHaveText('Checkout: Overview');
    await expectBackpackOnly(page);
  });
});
