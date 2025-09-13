import { expect, Page } from '@playwright/test';

export class HomePage {
  constructor(private readonly page: Page) {}

  async navigateToRegister() {
    await this.page.getByRole('link', { name: ' My Account' }).click();
    await this.page.getByRole('link', { name: 'Register' }).click();
    await expect(this.page).toHaveURL(/route=account\/register/);
  }
  async navigateToLogin() {
    await this.page.getByRole('link', { name: ' My Account' }).click();
    await this.page.getByRole('link', { name: 'Login' }).first().click();
    await expect(this.page).toHaveURL(/route=account\/login/);
  }

  async navigateToForgotPassword() {
    // Desde Login se accede a Forgotten Password
    await this.navigateToLogin();
    await this.page.getByRole('link', { name: /Forgotten Password/i }).first().click();
    await expect(this.page).toHaveURL(/route=account\/forgotten/);
  }

  async logoutIfNeeded() {
    const accountMenu = this.page.getByRole('link', { name: ' My Account' });
    if (await accountMenu.isVisible()) {
      await accountMenu.click();
      // Si existe Logout, lo usamos
      const logout = this.page.getByRole('link', { name: 'Logout' }).first();

      if (await logout.isVisible()) {
        await logout.click();
        const accountHeading = this.page.getByRole('heading', { name: /Account/i }).first();
        await expect(accountHeading).toBeVisible();
        await expect(this.page.getByText('You have been logged off your account. It is now safe to leave the computer.')).toBeVisible();   
        // Volver al home
        await this.page.getByRole('link', { name: 'Continue' }).click();
      } else {
        // Cerrar dropdown si no había logout
        await accountMenu.click();
      }
    }
  }

  async openCategory(categoryName: string) {
    // Hover menú topo y click en categoría
    const cat = this.page.getByRole('link', { name: categoryName }).first();
    await cat.hover();
    await cat.click();
  }

  async search(query: string) {
    await this.page.locator('input[name="search"]').fill(query);
    // En OpenCart el botón de la lupa suele estar junto al input
    const btn = this.page.locator('button[type="button"]').filter({ has: this.page.locator('i.fa-search') }).first();
    if (await btn.count()) {
      await btn.click();
    } else {
      await this.page.locator('input[name="search"]').press('Enter');
    }
    await expect(this.page).toHaveURL(/route=product\/search/);
  }

  async openCart() {
    // Ir directamente al carrito para evitar el mini-cart
    await this.page.goto('/index.php?route=checkout/cart');
    await expect(this.page).toHaveURL(/route=checkout\/cart/);
  }
}
