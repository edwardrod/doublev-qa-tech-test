import { expect, Page } from '@playwright/test';

export class CartPage {
  constructor(private readonly page: Page) {}

  private rowByProduct(name: string) {
    return this.page.locator('#content table tbody tr').filter({
      has: this.page.getByRole('link', { name: new RegExp(name, 'i') }),
    }).first();
  }

  async removeItem(productName: string) {
    const row = this.rowByProduct(productName);
    // botón remove suele ser .btn-danger (ícono trash)
    await row.locator('button.btn-danger, a.btn-danger').click();
    // el producto no debe estar más
    await expect(this.page.getByRole('link', { name: new RegExp(productName, 'i') })).toHaveCount(0);
  }

  async changeQuantity(productName: string, qty: number) {
    const row = this.rowByProduct(productName);
    const qtyInput = row.locator('input[name*="quantity"]');
    await qtyInput.fill(String(qty));

    // botón update (ícono refresh) suele ser .btn-primary con data-original-title="Update"
    const updateBtn = row.locator('button[data-original-title="Update"], i.fa-refresh, button.btn-primary').first();
    await updateBtn.click();
  }

  async updateCart() {
    // Algunos themes tienen botón update global
    const btn = this.page.getByRole('button', { name: /Update/i }).first();
    if (await btn.isVisible()) await btn.click();
  }

  async expectQuantity(productName: string, qty: number) {
    const row = this.rowByProduct(productName);
    await expect(row.locator('input[name*="quantity"]')).toHaveValue(String(qty));
  }

  async checkout() {
    // Botón Checkout
    const btn = this.page.getByRole('link', { name: /Checkout/i }).first();
    if (await btn.count()) {
      await btn.click();
    } else {
      await this.page.goto('/index.php?route=checkout/checkout');
    }
    await expect(this.page).toHaveURL(/route=checkout\/checkout/);
  }
}
