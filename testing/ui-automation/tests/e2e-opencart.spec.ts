import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { RegisterPage } from '../pages/RegisterPage';
import { LoginPage } from '../pages/LoginPage';
import { ForgotPasswordPage } from '../pages/ForgotPasswordPage';
import { CategoryPage } from '../pages/CategoryPage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import user from '../fixtures/user.json';


// Ensure all page objects and user fixture exist and are correctly implemented.

test('E2E OpenCart - flujo completo', async ({ page }) => {
  const home = new HomePage(page);
  const register = new RegisterPage(page);
  const login = new LoginPage(page);
  const forgot = new ForgotPasswordPage(page);
  const category = new CategoryPage(page);
  const product = new ProductPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  await page.goto('/');

  // Registro
  await home.navigateToRegister();
  await register.fillFormAndSubmit(user);
  await register.expectSuccess();

  // Login
  await home.logoutIfNeeded();
  await home.navigateToLogin();
  await login.login(user.email, user.password);
  await login.expectLogged();

  // Forgot password
  await home.logoutIfNeeded();
  await home.navigateToForgotPassword();
  await forgot.requestReset(user.email);
  await forgot.expectNoticeSent();

  // Laptops & Notebooks -> Show all
  await home.logoutIfNeeded();
  await home.navigateToLogin();
  await login.login(user.email, user.password);
  await home.openCategory('Laptops & Notebooks');
  await category.showAll('Laptops & Notebooks');

  // Agregar MacBook Pro
  await category.openProduct('MacBook Pro');
  await product.addToCart();
  await product.expectAdded();
//VAMOS BIEN
  // Buscar Samsung Galaxy y agregar
  await home.search('Samsung Galaxy');
  await category.openProduct('Samsung Galaxy Tab 10.1');
  await product.addToCart();
  //vamos bien

  // Eliminar MacBook Pro y agregar otra unidad de Galaxy
  await home.openCart();
  await cart.removeItem('MacBook Pro');
  await cart.changeQuantity('Samsung Galaxy Tab 10.1', 2);
  await cart.updateCart();
  await cart.expectQuantity('Samsung Galaxy Tab 10.1', 2);

  // Checkout completo hasta confirmación
  await cart.checkout();
  await checkout.fillGuestOrUseAccount(user); // según camino
  await checkout.selectDeliveryDetails();
  await checkout.selectShippingAndPayment();
  await checkout.confirmOrder();
  await checkout.expectOrderConfirmed();
});
