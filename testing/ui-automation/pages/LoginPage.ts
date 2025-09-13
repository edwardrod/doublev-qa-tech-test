import { expect, Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async login(email: string, password: string) {
    await this.page.getByLabel('E-Mail Address').fill(email);
    await this.page.getByLabel(/^Password$/).fill(password);
    await this.page.getByRole('button', { name: 'Login' }).click();
  }

  async expectLogged() {
    const accountMenu = this.page.getByRole('heading', { name: /My Account/i }).first();
    await expect(accountMenu).toBeVisible();
  }
}
