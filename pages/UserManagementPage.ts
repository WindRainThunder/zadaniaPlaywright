import { Page } from "@playwright/test";
import { test, expect } from "@playwright/test";

export class UserManagementPage {
  constructor(private page: Page) {}

  async deleteUserByEmail(email: string) {
    await this.page.locator("#search-input").fill(email);
    await this.page.locator("#table-user-row-delete-button").click();
    await this.page.locator("#delete-modal-delete-button").click();
    await this.page.locator("#search-input").fill("");
  }

  async deactivateUserByEmail(email: string) {
    await this.page.locator("#search-input").fill(email);
    await this.page.locator("#table-user-row-deactivate-button").click();
    await this.page.locator("#search-input").fill("");
  }

  async activateUserByEmail(email: string) {
    await this.page.locator("#search-input").fill(email);
    await this.page.locator("#table-user-row-deactivate-button").click();
    await this.page.locator("#search-input").fill("");
  }

  async checkCheckboxByEmail(email: string) {
    await this.page.locator("#search-input").fill(email);
    await this.page.locator('input[type="checkbox"]').check();
    await this.page.locator("#search-input").fill("");
  }

  async waitForPageLoaded() {
    await expect(this.page.locator("#add-user-button")).toBeVisible();
    await expect(this.page.locator("#search-input")).toBeVisible();
  }
}
