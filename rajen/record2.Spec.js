import { test, expect } from '@playwright/test';

test('auto generated file', async ({ page }) => {

  // Open SauceDemo
  await page.goto('https://www.saucedemo.com/');

  // Enter username
  await page.locator('[data-test="username"]').fill('standard_user');
  
  // Enter password
  await page.locator('[data-test="password"]').fill('secret_sauce');

  // Click Login
  await page.locator('[data-test="login-button123"]').click();

  // Verify successful login
  await expect(page).toHaveURL(
    'https://www.saucedemo.com/inventory.html'
  );

  // Open menu
  await page.getByRole('button', { name: 'Open Menu' }).click();

  // Logout
  await page.locator('[data-test="logout-sidebar-link"]').click();

  // Verify successful logout
  await expect(page).toHaveURL(
    'https://www.saucedemo.com/'
  );
});