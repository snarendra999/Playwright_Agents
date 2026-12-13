import { expect, type Page } from '@playwright/test';
import { signIn } from './support';

export const backpack = 'Sauce Labs Backpack';
export const bikeLight = 'Sauce Labs Bike Light';

export function productRow(page: Page, name: string) {
  return page.getByTestId('inventory-item').filter({
    has: page.getByText(name, { exact: true }),
  });
}

export async function openCart(page: Page) {
  await page.getByTestId('shopping-cart-link').click();
  await expect(page.getByTestId('title')).toHaveText('Your Cart');
}

export async function expectBackpackOnly(page: Page) {
  await expect(page.getByTestId('inventory-item')).toHaveCount(1);
  await expect(productRow(page, backpack).getByTestId('item-quantity')).toHaveText('1');
}

export async function startBackpackCheckout(page: Page) {
  await signIn(page);
  await productRow(page, backpack).getByRole('button', { name: 'Add to cart', exact: true }).click();
  await openCart(page);
  await page.getByRole('button', { name: 'Checkout', exact: true }).click();
  await expect(page.getByTestId('title')).toHaveText('Checkout: Your Information');
}

export async function submitCheckoutInformation(page: Page) {
  await page.getByRole('textbox', { name: 'First Name', exact: true }).fill('Alex');
  await page.getByRole('textbox', { name: 'Last Name', exact: true }).fill('Rivera');
  await page.getByRole('textbox', { name: 'Zip/Postal Code', exact: true }).fill('12345');
  await page.getByRole('button', { name: 'Continue', exact: true }).click();
  await expect(page.getByTestId('title')).toHaveText('Checkout: Overview');
}
