import { test, expect } from '@playwright/test';

async function goHome(page) {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'Home', exact: false })).toBeVisible();
}

async function addProductToCart(page, categoryName, productName) {
  await page.getByRole('link', { name: categoryName, exact: true }).click();
  const productLink = page.getByRole('link', { name: new RegExp(productName, 'i') }).first();
  await expect(productLink).toBeVisible();
  await productLink.click();

  const addDialogPromise = page.waitForEvent('dialog');
  await page.getByRole('link', { name: /Add to cart/i }).click();
  const addDialog = await addDialogPromise;
  await expect(addDialog.message()).toMatch(/Product added/i);
  await addDialog.accept();
}

test.describe('Regression Suite', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('01 homepage title is visible', async ({ page }) => {
    await goHome(page);
    await expect(page).toHaveTitle(/STORE/i);
  });

  test('02 top navigation links are visible', async ({ page }) => {
    await goHome(page);
    await expect(page.getByRole('link', { name: 'Home', exact: false })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Contact' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'About us' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Cart', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Log in' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Sign up' })).toBeVisible();
  });

  test('03 category links are visible', async ({ page }) => {
    await goHome(page);
    await expect(page.getByRole('link', { name: 'Phones' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Laptops' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Monitors' })).toBeVisible();
  });

  test('04 logo returns user to home page', async ({ page }) => {
    await goHome(page);
    await page.getByRole('link', { name: 'Laptops' }).click();
    await page.getByRole('link', { name: /MacBook air/i }).click();
    await page.getByRole('link', { name: 'PRODUCT STORE' }).click();
    await expect(page.getByRole('link', { name: /Samsung galaxy s6/i })).toBeVisible();
  });

  test('05 Home link from Cart returns to catalog', async ({ page }) => {
    await goHome(page);
    await page.getByRole('link', { name: 'Cart', exact: true }).click();
    await page.getByRole('link', { name: 'Home', exact: false }).click();
    await expect(page.getByRole('link', { name: /Samsung galaxy s6/i })).toBeVisible();
  });

  test('06 phones category shows phone products', async ({ page }) => {
    await goHome(page);
    await page.getByRole('link', { name: 'Phones' }).click();
    await expect(page.getByRole('link', { name: /Samsung galaxy s6/i })).toBeVisible();
  });

  test('07 laptops category shows laptop products', async ({ page }) => {
    await goHome(page);
    await page.getByRole('link', { name: 'Laptops' }).click();
    await expect(page.getByRole('link', { name: /MacBook air/i })).toBeVisible();
  });

  test('08 monitors category shows monitor products', async ({ page }) => {
    await goHome(page);
    await page.getByRole('link', { name: 'Monitors' }).click();
    await expect(page.getByRole('link', { name: /Apple monitor/i })).toBeVisible();
  });

  test('09 next pagination changes product list', async ({ page }) => {
    await goHome(page);
    const firstBefore = (await page.locator('#tbodyid .card-title').first().textContent()) || '';
    await page.locator('#next2').click();
    await expect.poll(async () => (await page.locator('#tbodyid .card-title').first().textContent()) || '').not.toEqual(firstBefore);
  });

  test('10 previous pagination returns toward first page', async ({ page }) => {
    await goHome(page);
    await page.locator('#next2').click();
    await page.locator('#prev2').click();
    await expect(page.getByRole('link', { name: /Samsung galaxy s6/i })).toBeVisible();
  });

  test('11 product cards have image and price', async ({ page }) => {
    await goHome(page);
    await expect(page.locator('#tbodyid .card img').first()).toBeVisible();
    await expect(page.locator('#tbodyid .card h5').first()).toContainText('$');
  });

  test('12 opening product details shows Add to cart', async ({ page }) => {
    await goHome(page);
    await page.getByRole('link', { name: /Samsung galaxy s6/i }).click();
    await expect(page.getByRole('heading', { name: /Samsung galaxy s6/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Add to cart/i })).toBeVisible();
  });

  test('13 signup modal opens and closes', async ({ page }) => {
    await goHome(page);
    await page.getByRole('link', { name: 'Sign up' }).click();
    await expect(page.locator('#signInModalLabel')).toBeVisible();
    await page.locator('#signInModal .modal-footer .btn-secondary').click();
    await expect(page.locator('#signInModalLabel')).toBeHidden();
  });

  test('14 login modal opens and closes', async ({ page }) => {
    await goHome(page);
    await page.getByRole('link', { name: 'Log in' }).click();
    await expect(page.locator('#logInModalLabel')).toBeVisible();
    await page.locator('#logInModal .modal-footer .btn-secondary').click();
    await expect(page.locator('#logInModalLabel')).toBeHidden();
  });

  test('15 signup with unique user succeeds', async ({ page }) => {
    await goHome(page);
    const username = `reg_user_${Date.now()}_a`;
    const password = 'RegPass123!';

    await page.getByRole('link', { name: 'Sign up' }).click();
    await page.locator('#sign-username').fill(username);
    await page.locator('#sign-password').fill(password);

    const dialogPromise = page.waitForEvent('dialog');
    await page.locator('#signInModal').getByRole('button', { name: 'Sign up' }).click();
    const dialog = await dialogPromise;
    await expect(dialog.message()).toMatch(/Sign up successful\./i);
    await dialog.accept();
  });

  test('16 login with existing user shows welcome', async ({ page }) => {
    await goHome(page);
    const username = `reg_user_${Date.now()}_b`;
    const password = 'RegPass123!';

    await page.getByRole('link', { name: 'Sign up' }).click();
    await page.locator('#sign-username').fill(username);
    await page.locator('#sign-password').fill(password);
    const signDialogPromise = page.waitForEvent('dialog');
    await page.locator('#signInModal').getByRole('button', { name: 'Sign up' }).click();
    const signDialog = await signDialogPromise;
    await signDialog.accept();

    await page.getByRole('link', { name: 'Log in' }).click();
    await page.locator('#loginusername').fill(username);
    await page.locator('#loginpassword').fill(password);
    await page.locator('#logInModal').getByRole('button', { name: 'Log in' }).click();
    await expect(page.getByRole('link', { name: new RegExp(`Welcome ${username}`) })).toBeVisible();
  });

  test('17 logout returns auth links', async ({ page }) => {
    await goHome(page);
    const username = `reg_user_${Date.now()}_c`;
    const password = 'RegPass123!';

    await page.getByRole('link', { name: 'Sign up' }).click();
    await page.locator('#sign-username').fill(username);
    await page.locator('#sign-password').fill(password);
    const signDialogPromise = page.waitForEvent('dialog');
    await page.locator('#signInModal').getByRole('button', { name: 'Sign up' }).click();
    const signDialog = await signDialogPromise;
    await signDialog.accept();

    await page.getByRole('link', { name: 'Log in' }).click();
    await page.locator('#loginusername').fill(username);
    await page.locator('#loginpassword').fill(password);
    await page.locator('#logInModal').getByRole('button', { name: 'Log in' }).click();
    await expect(page.getByRole('link', { name: new RegExp(`Welcome ${username}`) })).toBeVisible();

    await page.getByRole('link', { name: 'Log out' }).click();
    await expect(page.getByRole('link', { name: 'Log in' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Sign up' })).toBeVisible();
  });

  test('18 login with non-existing user shows validation alert', async ({ page }) => {
    await goHome(page);
    await page.getByRole('link', { name: 'Log in' }).click();
    await page.locator('#loginusername').fill(`missing_${Date.now()}`);
    await page.locator('#loginpassword').fill('WrongPass123!');

    const dialogPromise = page.waitForEvent('dialog');
    await page.locator('#logInModal').getByRole('button', { name: 'Log in' }).click();
    const dialog = await dialogPromise;
    await expect(dialog.message()).toMatch(/User does not exist\./i);
    await dialog.accept();
  });

  test('19 contact modal send message works', async ({ page }) => {
    await goHome(page);
    await page.getByRole('link', { name: 'Contact' }).click();
    await expect(page.locator('#exampleModalLabel')).toBeVisible();
    await page.locator('#recipient-email').fill('qa@example.com');
    await page.locator('#recipient-name').fill('Regression Suite');
    await page.locator('#message-text').fill('Test message from regression suite.');

    const dialogMessagePromise = new Promise((resolve) => {
      page.once('dialog', async (dialog) => {
        const message = dialog.message();
        await dialog.accept();
        resolve(message);
      });
    });
    await page.locator('#exampleModal .modal-footer .btn-primary').click({ force: true });
    const dialogMessage = await dialogMessagePromise;
    expect(dialogMessage).toMatch(/Thanks for the message/i);
  });

  test('20 about us modal opens and can be closed', async ({ page }) => {
    await goHome(page);
    await page.getByRole('link', { name: 'About us' }).click();
    await expect(page.locator('#videoModalLabel')).toBeVisible();
    await expect(page.locator('#example-video')).toBeVisible();
    await page.locator('#videoModal .modal-footer .btn-secondary').click();
    await expect(page.locator('#videoModalLabel')).toBeHidden();
  });

  test('21 adding one phone to cart shows in cart', async ({ page }) => {
    await goHome(page);
    await addProductToCart(page, 'Phones', 'Samsung galaxy s6');
    await page.getByRole('link', { name: 'Cart', exact: true }).click();
    await expect(page.getByRole('cell', { name: /Samsung galaxy s6/i })).toBeVisible();
  });

  test('22 adding one laptop to cart shows in cart', async ({ page }) => {
    await goHome(page);
    await addProductToCart(page, 'Laptops', 'MacBook air');
    await page.getByRole('link', { name: 'Cart', exact: true }).click();
    await expect(page.getByRole('cell', { name: /MacBook air/i })).toBeVisible();
  });

  test('23 adding one monitor to cart shows in cart', async ({ page }) => {
    await goHome(page);
    await addProductToCart(page, 'Monitors', 'Apple monitor');
    await page.getByRole('link', { name: 'Cart', exact: true }).click();
    await expect(page.getByRole('cell', { name: /Apple monitor/i })).toBeVisible();
  });

  test('24 adding two products shows both in cart', async ({ page }) => {
    await goHome(page);
    await addProductToCart(page, 'Phones', 'Samsung galaxy s6');
    await page.getByRole('link', { name: 'Home', exact: false }).click();
    await addProductToCart(page, 'Monitors', 'Apple monitor');

    await page.getByRole('link', { name: 'Cart', exact: true }).click();
    await expect(page.getByRole('cell', { name: /Samsung galaxy s6/i })).toBeVisible();
    await expect(page.getByRole('cell', { name: /Apple monitor/i })).toBeVisible();
  });

  test('25 deleting an item removes it from cart', async ({ page }) => {
    await goHome(page);
    await addProductToCart(page, 'Phones', 'Samsung galaxy s6');
    await page.getByRole('link', { name: 'Cart', exact: true }).click();

    const rows = page.locator('#tbodyid tr');
    await expect(rows).toHaveCount(1);
    await rows.first().getByRole('link', { name: 'Delete' }).click();
    await expect(rows).toHaveCount(0);
  });

  test('26 place order modal fields are visible', async ({ page }) => {
    await goHome(page);
    await addProductToCart(page, 'Phones', 'Samsung galaxy s6');
    await page.getByRole('link', { name: 'Cart', exact: true }).click();
    await page.getByRole('button', { name: 'Place Order' }).click();
    await expect(page.locator('#orderModalLabel')).toBeVisible();

    await expect(page.locator('#orderModal #name')).toBeVisible();
    await expect(page.locator('#orderModal #country')).toBeVisible();
    await expect(page.locator('#orderModal #city')).toBeVisible();
    await expect(page.locator('#orderModal #card')).toBeVisible();
    await expect(page.locator('#orderModal #month')).toBeVisible();
    await expect(page.locator('#orderModal #year')).toBeVisible();
  });

  test('27 cart total is numeric when item exists', async ({ page }) => {
    await goHome(page);
    await addProductToCart(page, 'Phones', 'Samsung galaxy s6');
    await page.getByRole('link', { name: 'Cart', exact: true }).click();

    await expect.poll(async () => Number(((await page.locator('#totalp').textContent()) || '0').trim())).toBeGreaterThan(0);
  });

  test('28 successful purchase shows confirmation title', async ({ page }) => {
    await goHome(page);
    await addProductToCart(page, 'Phones', 'Samsung galaxy s6');
    await page.getByRole('link', { name: 'Cart', exact: true }).click();
    await page.getByRole('button', { name: 'Place Order' }).click();

    await page.locator('#name').fill('Regression User');
    await page.locator('#country').fill('USA');
    await page.locator('#city').fill('Miami');
    await page.locator('#card').fill('1234123412341234');
    await page.locator('#month').fill('03');
    await page.locator('#year').fill('2026');

    await page.getByRole('button', { name: 'Purchase' }).click();
    await expect(page.getByRole('heading', { name: 'Thank you for your purchase!' })).toBeVisible();
  });

  test('29 purchase confirmation has amount and card details', async ({ page }) => {
    await goHome(page);
    await addProductToCart(page, 'Monitors', 'Apple monitor');
    await page.getByRole('link', { name: 'Cart', exact: true }).click();
    await page.getByRole('button', { name: 'Place Order' }).click();

    await page.locator('#name').fill('Regression User');
    await page.locator('#country').fill('USA');
    await page.locator('#city').fill('Miami');
    await page.locator('#card').fill('4111111111111111');
    await page.locator('#month').fill('04');
    await page.locator('#year').fill('2027');

    await page.getByRole('button', { name: 'Purchase' }).click();
    const details = page.locator('.sweet-alert p.lead');
    await expect(details).toContainText('Amount');
    await expect(details).toContainText('Card Number');
  });

  test('30 confirmation OK returns to normal state', async ({ page }) => {
    await goHome(page);
    await addProductToCart(page, 'Laptops', 'MacBook air');
    await page.getByRole('link', { name: 'Cart', exact: true }).click();
    await page.getByRole('button', { name: 'Place Order' }).click();

    await page.locator('#name').fill('Regression User');
    await page.locator('#country').fill('USA');
    await page.locator('#city').fill('Miami');
    await page.locator('#card').fill('5555444433332222');
    await page.locator('#month').fill('05');
    await page.locator('#year').fill('2028');

    await page.getByRole('button', { name: 'Purchase' }).click();
    await expect(page.getByRole('heading', { name: 'Thank you for your purchase!' })).toBeVisible();
    await page.getByRole('button', { name: 'OK' }).click();
    await expect(page.getByRole('heading', { name: 'Thank you for your purchase!' })).toBeHidden();
  });
});
