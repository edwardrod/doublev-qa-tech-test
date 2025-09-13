import { expect, Page } from '@playwright/test';

export class ForgotPasswordPage {
  constructor(private readonly page: Page) {}

  async requestReset(email: string) {
    await this.page.getByLabel('E-Mail Address').fill(email);
    await this.page.getByRole('button', { name: 'Continue' }).click();
  }

  async expectNoticeSent() {
    // Suele aparecer un alert-success en la parte superior
    const successAlert = this.page.locator('.alert-success');
    await expect(successAlert).toBeVisible();
  }
}
