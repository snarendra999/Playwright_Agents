// spec: specs/saucedemo-test-plan.md
// seed: tests/seed.spec.ts

import { expect, test } from '@playwright/test';
import { signIn } from './support';

const ascendingNames = [
  'Sauce Labs Backpack',
  'Sauce Labs Bike Light',
  'Sauce Labs Bolt T-Shirt',
  'Sauce Labs Fleece Jacket',
  'Sauce Labs Onesie',
  'Test.allTheThings() T-Shirt (Red)',
];

test.describe('Browse and sort products', () => {
  test('Change inventory sort order', async ({ page }) => {
    // Sign in and verify that Sort products defaults to Name (A to Z).
    await signIn(page);
    const sort = page.getByRole('combobox', { name: 'Sort products' });
    const names = page.locator('[data-test="inventory-item-name"]');
    const prices = page.locator('[data-test="inventory-item-price"]');
    await expect(sort.locator('option:checked')).toHaveText('Name (A to Z)');
    await expect(names).toHaveText(ascendingNames);

    // Select all four options and verify full ordering and that all six products remain present once per sort.
    const ascendingPrices = (await prices.allTextContents()).sort(
      (left, right) => Number(left.replace('$', '')) - Number(right.replace('$', '')),
    );
    const descendingPrices = [...ascendingPrices].reverse();
    const sortOrders = [
      { label: 'Name (Z to A)', expectedNames: [...ascendingNames].reverse() },
      {
        label: 'Price (low to high)',
        expectedPrices: ascendingPrices,
        first: 'Sauce Labs Onesie',
        last: 'Sauce Labs Fleece Jacket',
      },
      {
        label: 'Price (high to low)',
        expectedPrices: descendingPrices,
        first: 'Sauce Labs Fleece Jacket',
        last: 'Sauce Labs Onesie',
      },
      { label: 'Name (A to Z)', expectedNames: ascendingNames },
    ];

    for (const order of sortOrders) {
      await test.step(order.label, async () => {
        await sort.selectOption({ label: order.label });
        await expect(sort.locator('option:checked')).toHaveText(order.label);
        if (order.expectedNames) {
          await expect(names).toHaveText(order.expectedNames);
        } else {
          await expect(prices).toHaveText(order.expectedPrices);
          await expect(names.first()).toHaveText(order.first);
          await expect(names.last()).toHaveText(order.last);
          await expect.poll(async () => (await names.allTextContents()).sort()).toEqual(ascendingNames);
        }
      });
    }
  });
});
