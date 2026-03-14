import { expect } from '@playwright/test';
import { test } from '../fixtures';

test('user can complete purchase using page objects', async ({ page, homePage, productPage, itemPage, header, cart, formPurchase }) => {
  page.on('dialog', async (dialog) => {
    await dialog.accept();
  });

  await page.goto('/');
  await expect(page.getByRole('link', { name: /Welcome/i })).toBeVisible();

  await homePage.clickLaptopButton();
  await productPage.clickLaptopItem();
  await itemPage.clickAddToCart();
  await header.clickHomeLink();
  await homePage.clickMonitorButton();
  await productPage.clickMonitorItem();
  await itemPage.clickAddToCart();

  await header.clickCartLink();
  await expect(page.getByRole('cell', { name: 'MacBook air' })).toBeVisible();
  await expect(page.getByRole('cell', { name: 'Apple monitor 24' })).toBeVisible();

  await cart.clickplaceOrder();
  await expect(page.getByRole('heading', { name: 'Place order' })).toBeVisible();

  await formPurchase.fillNameInput('Elena');
  await formPurchase.fillCountryInput('USA');
  await formPurchase.fillCityInput('Miami');
  await formPurchase.fillCreditCardInput('1234123412341234');
  await formPurchase.fillMonthInput('03');
  await formPurchase.fillYearInput('2025');
  await formPurchase.clickPurchaseButton();

  await expect(page.getByRole('heading', { name: 'Thank you for your purchase!' })).toBeVisible();
  await page.getByRole('button', { name: 'OK' }).click();
});