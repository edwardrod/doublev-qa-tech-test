import { expect, Page } from '@playwright/test';

export class CategoryPage {
  constructor(private readonly page: Page) {}

  async showAll(categoryName: string) {
    // En el menú suele existir "Show All <Category>"
    const link = this.page.getByRole('link', { name: new RegExp(`Show All ${categoryName}`, 'i') });
    if (await link.count()) {
      await link.click();
    }
    await expect(this.page.getByRole('heading', { name: new RegExp(categoryName, 'i') })).toBeVisible();
  }

  async openProduct(productName: string) {
    await this.page.getByRole('link', { name: new RegExp(`^${productName}$`, 'i') }).first().click();
    await expect(this.page.getByRole('heading', { name: new RegExp(productName, 'i') })).toBeVisible();
  }
}
