import { expect } from '@playwright/test';
import { test } from '../fixtures';

test('has title', async ({ page, homePage, productPage, itemPage, header, cart, formPurchase }) => {
  await page.goto('https://demoblaze.com/');
  await homePage.clickLaptopButton();
  await productPage.clickLaptopItem();
  await itemPage.clickAddToCart();
  await header.clickHomeLink();
  await homePage.clickMonitorButton();
  await productPage.clickMonitorItem();
  await itemPage.clickAddToCart();

  //expect 
  //here I would expect that exactly both ordered items are in the bag. 

  await header.clickCartLink();
  await cart.clickplaceOrder();

 //here need to put smth as waiting - like waiting of the title of the page. The page doesn't have enough time to upload

  await formPurchase.fillNameInput('Elena');
  await formPurchase.fillNameInput('USA');
  await formPurchase.fillNameInput('Miami');
  await formPurchase.fillNameInput('1234123412341234');
  await formPurchase.fillNameInput('03');
  await formPurchase.fillNameInput('2025');
});