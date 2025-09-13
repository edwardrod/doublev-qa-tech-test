import { expect, Page } from '@playwright/test';
import type { TestUser } from './RegisterPage';

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  private async clickContinueIn(sectionSelector: string) {
    const section = this.page.locator(sectionSelector);
    const continueBtn = section.getByRole('button', { name: /Continue/i });
    await continueBtn.first().click();
  }

  async fillGuestOrUseAccount(user: TestUser) {
        await this.page.getByRole('heading', { name: 'Step 2: Billing Details' }).click();
        await expect(this.page.locator('#collapse-payment-address')).toBeVisible();
        const Name= this.page.getByLabel('First Name');
        if (await Name.isVisible() ) {
        // Cuenta nueva: llenar formulario
          await this.page.getByLabel('First Name').fill(user.firstName);
          await this.page.getByLabel('Last Name').fill(user.lastName);
          await this.page.getByLabel('Company').fill('Pruebas SAS');
          await this.page.getByLabel('Address 1').fill('742 Evergreen Terrace');
          await this.page.getByLabel('City').fill('Springfield');
          await this.page.getByLabel('Post Code').fill('00000');
          await this.page.locator('#input-payment-country').selectOption({ index: 1 }); // cualquier país
          await this.page.locator('#input-payment-zone').selectOption({ index: 1 });    // cualquier estado
          await this.clickContinueIn('#collapse-payment-address');
      } else {
        // Cuenta existente: solo continuar
        await this.clickContinueIn('#collapse-payment-address');
      //}
    
  }}

  async selectDeliveryDetails() {
    // Dirección de entrega: solo continuar
    if (await this.page.locator('#collapse-payment-address').count()) {
      await this.clickContinueIn('#collapse-shipping-address');
    }
  }

  async selectShippingAndPayment() {
    // Método de entrega
    if (await this.page.locator('#collapse-shipping-method').count()) {
      await this.clickContinueIn('#collapse-shipping-method');
    }
    // Términos y condiciones + método de pago
    const paymentMethod = this.page.locator('#collapse-payment-method');
    if (await paymentMethod.count()) {
      // Aceptar términos si está el checkbox
      await paymentMethod.getByRole('checkbox').check();
      await this.clickContinueIn('#collapse-payment-method');
    }
    // Confirmación: estamos en el paso final
    //await this.clickContinueIn('#collapse-payment-address');
  }

  async confirmOrder() {
    const confirmBtn = this.page.getByRole('button', { name: /Confirm Order/i });
    await confirmBtn.click();
  }

  async expectOrderConfirmed() {
    await expect(this.page.getByRole('heading', { name: /Your order has been placed!/i })).toBeVisible();
  }
}
