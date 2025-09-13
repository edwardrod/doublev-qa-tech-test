import { expect, Page } from '@playwright/test';

export class ProductPage {
  constructor(private readonly page: Page) {}

  async addToCart() {
    // OpenCart usa #button-cart, pero mantenemos fallback por accesibilidad
    const addBtn = this.page.locator('#button-cart');
    if (await addBtn.count()) {
      await addBtn.click();
    } else {
      await this.page.getByRole('button', { name: /Add to Cart/i }).click();
    }
  }

  async expectAdded() {
    await expect(this.page.locator('.alert-success')).toContainText(/Success: You have added/i);
  }
}
