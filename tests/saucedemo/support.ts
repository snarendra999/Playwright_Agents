import { expect, type Page } from '@playwright/test';

export const siteUrl = 'https://www.saucedemo.com/';

export async function signIn(page: Page) {
  await page.goto(siteUrl);
  await page.getByRole('textbox', { name: 'Username', exact: true }).fill('standard_user');
  await page.getByRole('textbox', { name: 'Password', exact: true }).fill('secret_sauce');
  await page.getByRole('button', { name: 'Login', exact: true }).click();
  await expect(page.locator('[data-test="title"]')).toHaveText('Products');
}
