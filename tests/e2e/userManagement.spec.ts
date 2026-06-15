import { test, expect } from "@playwright/test";
import { LoginPage } from "../../pages/LoginPage";
import { UserCreatePage } from "../../pages/UserCreatePage";
import { UserManagementPage } from "../../pages/UserManagementPage";
import { createUniqueUser, UserData } from "../../utils/createUniqueUser";

test("should create and delete user without leaving test data", async ({
  page,
}) => {
  const user = process.env.TEST_USER;
  const password = process.env.TEST_PASS;
  const loginPage = new LoginPage(page);
  const userCreatePage = new UserCreatePage(page);
  const userManagementPage = new UserManagementPage(page);
  const userToAdd = createUniqueUser();

  await loginPage.goto();
  await loginPage.login(user ?? "", password ?? "");

  await userCreatePage.openAddUserForm();
  await userCreatePage.fillAddUserForm(userToAdd);
  await userCreatePage.submit();
  await expect(page.getByText(userToAdd.email)).toBeVisible();

  await userManagementPage.deleteUserByEmail(userToAdd.email);
  await expect(page.getByText(userToAdd.email)).not.toBeVisible();
});

test("should deactivate and activate user without leaving test data", async ({
  page,
}) => {
  const user = process.env.TEST_USER;
  const password = process.env.TEST_PASS;
  const loginPage = new LoginPage(page);
  const userCreatePage = new UserCreatePage(page);
  const userManagementPage = new UserManagementPage(page);
  const userToActivate = createUniqueUser();

  await loginPage.goto();
  await loginPage.login(user ?? "", password ?? "");

  await userCreatePage.openAddUserForm();
  await userCreatePage.fillAddUserForm(userToActivate);
  await userCreatePage.submit();
  await expect(page.getByText(userToActivate.email)).toBeVisible();

  await userManagementPage.deactivateUserByEmail(userToActivate.email);
  await page.locator("#search-input").fill(userToActivate.email);
  await expect(page.locator("#table-user-row-deactivate-button")).toHaveText(
    "Activate",
  );

  await userManagementPage.activateUserByEmail(userToActivate.email);
  await page.locator("#search-input").fill(userToActivate.email);
  await expect(page.locator("#table-user-row-deactivate-button")).toHaveText(
    "Deactivate",
  );

  await userManagementPage.deleteUserByEmail(userToActivate.email);
  await expect(page.getByText(userToActivate.email)).not.toBeVisible();
});

test("should delete selected Users without leaving test data", async ({
  page,
}) => {
  const user = process.env.TEST_USER;
  const password = process.env.TEST_PASS;
  const loginPage = new LoginPage(page);
  const userCreatePage = new UserCreatePage(page);
  const userManagementPage = new UserManagementPage(page);
  const usersToDelete = [
    createUniqueUser(),
    createUniqueUser(),
    createUniqueUser(),
  ];
  let howManyUsersAdd;

  await loginPage.goto();
  await loginPage.login(user ?? "", password ?? "");

  for (const userToAdd of usersToDelete) {
    await userCreatePage.openAddUserForm();
    await userCreatePage.fillAddUserForm(userToAdd);
    await userCreatePage.submit();
  }

  for (const userToCheck of usersToDelete) {
    await userManagementPage.checkCheckboxByEmail(userToCheck.email);
  }

  await page.locator("#user-table-delete-selected-users-button").click();
  await page.locator("#delete-modal-delete-button").click();

  for (const deletedUser of usersToDelete) {
    await expect(page.getByText(deletedUser.email)).not.toBeVisible();
  }
});

test("should navigate between pages", async ({ page }) => {
  const user = process.env.TEST_USER;
  const password = process.env.TEST_PASS;
  const loginPage = new LoginPage(page);
  const userCreatePage = new UserCreatePage(page);
  const userManagementPage = new UserManagementPage(page);
  const userMax = 20;
  let usersToAdd = [];

  await loginPage.goto();
  await loginPage.login(user ?? "", password ?? "");

  await expect(page.getByRole("checkbox").first()).toBeVisible();
  const text = await page.getByText(/Displaying items/i).textContent();
  const numbers = text?.match(/\d+/g)?.map(Number) ?? [];
  const [from, to, total] = numbers;

  if (total < userMax) {
    let howManyUsersAdd = userMax - total;

    for (let i = 0; i < howManyUsersAdd; i++) {
      usersToAdd.push(createUniqueUser());
    }

    if (howManyUsersAdd > 0) {
      for (const userToAdd of usersToAdd) {
        await userCreatePage.openAddUserForm();
        await userCreatePage.fillAddUserForm(userToAdd);
        await userCreatePage.submit();
      }
    }
  }

  await expect(page.getByRole("checkbox").first()).toBeVisible();
  await expect(page.getByText(/Displaying items/i)).toContainText(
    "Displaying items 1 - 5 of " + userMax,
  );

  await page.locator("#pagination-next-button").click();
  await expect(page.getByRole("checkbox").first()).toBeVisible();
  await expect(page.getByText(/Displaying items/i)).toContainText(
    "Displaying items 6 - 10 of " + userMax,
  );

  await page.locator("#pagination-page-items").selectOption("15");
  await expect(page.getByText(/Displaying items/i)).toContainText(
    "Displaying items 16 - 20 of " + userMax,
  );

  await page.locator("#pagination-prev-button").click();
  await expect(page.getByRole("checkbox").first()).toBeVisible();
  await expect(page.getByText(/Displaying items/i)).toContainText(
    "Displaying items 1 - 15 of " + userMax,
  );

  if (usersToAdd.length > 0) {
    for (const userToCheck of usersToAdd) {
      await userManagementPage.checkCheckboxByEmail(userToCheck.email);
    }
    await page.locator("#user-table-delete-selected-users-button").click();
    await page.locator("#delete-modal-delete-button").click();
    for (const userToDelete of usersToAdd) {
      await expect(page.getByText(userToDelete.email)).not.toBeVisible();
    }
  }
});

test("should update user", async ({ page }) => {
  const user = process.env.TEST_USER;
  const password = process.env.TEST_PASS;
  const loginPage = new LoginPage(page);
  const userCreatePage = new UserCreatePage(page);
  const userManagementPage = new UserManagementPage(page);
  const userToAdd = createUniqueUser();
  const updatedEmail = "Updated@email.com";
  const updatedPhone = "987654321";

  await loginPage.goto();
  await loginPage.login(user ?? "", password ?? "");

  await userCreatePage.openAddUserForm();
  await userCreatePage.fillAddUserForm(userToAdd);
  await userCreatePage.submit();
  await expect(page.getByText(userToAdd.email)).toBeVisible();

  await page.locator("#search-input").fill(userToAdd.email);
  await expect(page.getByRole("checkbox").first()).toBeVisible();
  await page.locator("#table-user-row-update-button").click();
  await page.locator("#email").fill(updatedEmail);
  await page.locator("#phoneNumber").fill(updatedPhone);
  await page.locator("#submit-button").click();
  await page.locator("#search-input").fill(updatedEmail);
  await expect(page.getByRole("checkbox").first()).toBeVisible();
  await expect(page.locator("#user-row-email")).toHaveText(updatedEmail);
  await expect(page.locator("#user-row-phone-number")).toHaveText(updatedPhone);

  await userManagementPage.deleteUserByEmail(updatedEmail);
  await expect(page.getByText(updatedEmail)).not.toBeVisible();
});
