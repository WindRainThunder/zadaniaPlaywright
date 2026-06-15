import { test, expect } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage";

test("user can log in with valid credentials", async ({ page }) => {
  const user = process.env.TEST_USER;
  const password = process.env.TEST_PASS;
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(user ?? "", password ?? "");

  await expect(page.locator("[id='logout-button']")).toBeVisible();
});

test("user sees error for invalid credentials", async ({ page }) => {
  const user = process.env.WRONG_USER;
  const password = process.env.WRONG_PASS;
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(user ?? "", password ?? "");

  await expect(page.getByText("Invalid email or password.")).toBeVisible();
});

test("should show browser validation for invalid email format", async ({
  page,
}) => {
  const user = "test";
  const password = "12345";
  const loginPage = new LoginPage(page);

  await loginPage.goto();
  await loginPage.login(user ?? "", password ?? "");

  const emailInput = page.getByLabel("Email");

  const validationMessage = await emailInput.evaluate(
    (el: HTMLInputElement) => el.validationMessage,
  );

  expect(validationMessage).toContain("@");
});
