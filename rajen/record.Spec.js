import { test, expect } from '@playwright/test';

test('record demo test', async ({ page }) => {

  // Open SauceDemo
  await page.goto('https://www.saucedemo.com/');

  // Login
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // Verify login was successful
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

  // Open menu
  await page.getByRole('button', { name: 'Open Menu' }).click();

  // Logout
  await page.locator('[data-test="logout-sidebar-link"]').click();

  // Verify logout was successful
  await expect(page).toHaveURL('https://www.saucedemo.com/');
});

