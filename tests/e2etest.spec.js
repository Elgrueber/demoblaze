import { expect } from '@playwright/test';
import { test } from '../fixtures';
import { purchaseData } from '../testData';

test('complete purchase flow', async ({ page, homePage, productPage, itemPage, header, cart, formPurchase }) => {
  await page.goto('https://demoblaze.com/');
  await homePage.clickLaptopButton();
  await productPage.clickLaptopItem();
  await itemPage.clickAddToCart();
  await header.clickHomeLink();
  await homePage.clickMonitorButton();
  await productPage.clickMonitorItem();
  await itemPage.clickAddToCart();

  await header.clickCartLink();
  await page.waitForSelector('#tbodyid', { timeout: 10000 });
  await cart.clickplaceOrder();
  await page.waitForSelector('#orderModal', { state: 'visible', timeout: 10000 });

  await formPurchase.fillForm(purchaseData);
  await formPurchase.clickPurchaseButton();

  await expect(page.locator('.sweet-alert')).toBeVisible({ timeout: 10000 });
});