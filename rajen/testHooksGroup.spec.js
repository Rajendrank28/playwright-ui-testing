import { test, expect } from "@playwright/test";

test.beforeEach( async ({ page }) => {
  await page.goto("https://www.saucedemo.com/");
  await page.pause();
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill("standard_user");
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill("secret_sauce");
  await page.locator('[data-test="login-button"]').click();
  await page.waitForURL("https://www.saucedemo.com/inventory.html");
  await page.pause();
});

test.only("cart page", async ({ page }) => {
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await page.locator('[data-test="shopping-cart-link"]').click();
  await page.getByText("Sauce Labs Backpackcarry.").click();
  await page.locator('[data-test="checkout"]').click();
  await page.locator('[data-test="firstName"]').click();
  await page.locator('[data-test="firstName"]').fill("standard_user");
  await page.locator('[data-test="lastName"]').click();
  await page.locator('[data-test="lastName"]').fill("user");
  await page.locator('[data-test="postalCode"]').click();
  await page.locator('[data-test="postalCode"]').fill("5600378");
  await page.locator('[data-test="continue"]').click();
  await page.locator('[data-test="cart-list"]').click();
  await page.locator("div").filter({ hasText: "Swag Labs" }).nth(4).click();
});


// test.afterAll("logout", async ({ page }) => {
//   await page.goto("https://www.saucedemo.com/");
//   await page.locator('[data-test="username"]').click();
//   await page.locator('[data-test="username"]').fill("standard_user");
//   await page.locator('[data-test="password"]').click();
//   await page.locator('[data-test="password"]').fill("secret_sauce");
//   await page.locator('[data-test="login-button"]').click();
//   await page.getByRole("button", { name: "Open Menu" }).click();
//   await page.locator('[data-test="logout-sidebar-link"]').click();
// });

// test.afterAll('after logout',async(page)=>{
//   await page.close();
// })