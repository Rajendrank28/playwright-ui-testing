import { test, expect } from "@playwright/test";
import { LoginPage } from "./pages/loginPage";

test("test", async ({ page }) => {
  const login = new LoginPage(page);

  await page.goto("https://the-internet.herokuapp.com/login");

  await login.login("tomsmith", "SuperSecretPassword!");

  await page.getByRole("link", { name: "Logout" }).click();
});
