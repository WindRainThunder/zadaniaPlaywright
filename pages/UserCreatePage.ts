import { Page } from "@playwright/test";
import { UserData } from "../utils/createUniqueUser";

export class UserCreatePage {
  constructor(private page: Page) {}

  async openAddUserForm() {
    await this.page.locator("[id='add-user-button']").click();
  }

  async fillAddUserForm(user: UserData) {
    await this.page.locator("#name").fill(user.name);
    await this.page.locator("#surname").fill(user.surname);
    await this.page.locator("#email").fill(user.email);

    await this.page.locator("#password").fill(user.password);
    await this.page.locator("#confirmPassword").fill(user.confirmPassword);

    await this.page.locator("#phoneNumber").fill(user.phoneNumber);
    await this.page.getByLabel("Birth Date").fill(user.birthDate);

    await this.page.locator("#position").selectOption(user.position);
    await this.page.locator("#salary").fill(user.salary);
    await this.page.locator("#contractType").selectOption(user.contractType);

    await this.page.getByLabel("Start Time").fill(user.startTime);
    await this.page.getByLabel("End Time").fill(user.endTime);

    await this.page.getByLabel("Notes").fill(user.notes);

    const isActivated = this.page.getByLabel("Is Activated");
    const isAdmin = this.page.getByLabel("Is Admin");

    if (user.isActivated) {
      await isActivated.check();
    } else {
      await isActivated.uncheck();
    }

    if (user.isAdmin) {
      await isAdmin.check();
    } else {
      await isAdmin.uncheck();
    }
  }

  async submit() {
    await this.page.getByRole("button", { name: "Submit" }).click();
  }
}
