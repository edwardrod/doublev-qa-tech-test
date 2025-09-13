import { expect, Page } from '@playwright/test';

export type TestUser = {
  firstName: string;
  lastName: string;
  email: string;
  telephone: string;
  password: string;
};

export class RegisterPage {
  constructor(private readonly page: Page) {}

  async fillFormAndSubmit(user: TestUser) {
    await this.page.getByLabel('First Name').fill(user.firstName);
    await this.page.getByLabel('Last Name').fill(user.lastName);
    await this.page.getByLabel('E-Mail').fill(user.email);
    await this.page.getByLabel('Telephone').fill(user.telephone);
    // Generar un correo aleatorio si no se proporciona uno
    const email = `user_${Math.random().toString(36).substring(2, 10)}@example.com`;
    await this.page.getByLabel('E-Mail').fill(email);
    await this.page.getByLabel(/^Password$/).fill(user.password);
    await this.page.getByLabel('Password Confirm').fill(user.password);

    // Newsletter (No)
    const newsletterNo = this.page.locator('input[name="newsletter"][value="0"]');
    if (await newsletterNo.isVisible()) await newsletterNo.check();

    // Privacy Policy
    await this.page.getByRole('checkbox').check();


    await this.page.getByRole('button', { name: 'Continue' }).click();
  }

  async expectSuccess() {
    await expect(this.page.getByText('Congratulations! Your new')).toBeVisible();   
    await this.page.getByRole('link', { name: 'Continue' }).click();
  }
}
