import { test, expect } from '@playwright/test';

test.describe('Smoke', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test('homepage loads with core navigation', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/STORE/i);
    await expect(page.getByRole('link', { name: 'Home', exact: false })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Contact' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'About us' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Cart', exact: true })).toBeVisible();
  });

  test('user can open a product details page', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('link', { name: 'Laptops' }).click();
    await page.getByRole('link', { name: 'MacBook air' }).click();

    await expect(page.getByRole('heading', { name: 'MacBook air' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Add to cart' })).toBeVisible();
  });

  test('cart page is accessible', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('link', { name: 'Cart', exact: true }).click();

    await expect(page).toHaveURL(/cart\.html$/);
    await expect(page.getByRole('button', { name: 'Place Order' })).toBeVisible();
  });

  test('user can sign up and log in', async ({ page }) => {
    await page.goto('/');

    const username = `smoke_user_${Date.now()}`;
    const password = 'SmokePass123!';

    await page.getByRole('link', { name: 'Sign up' }).click();
    await expect(page.locator('#signInModalLabel')).toBeVisible();
    await page.locator('#sign-username').fill(username);
    await page.locator('#sign-password').fill(password);

    const signUpDialogPromise = page.waitForEvent('dialog');
    await page.locator('#signInModal').getByRole('button', { name: 'Sign up' }).click();
    const signUpDialog = await signUpDialogPromise;
    await expect(signUpDialog.message()).toMatch(/Sign up successful\./i);
    await signUpDialog.accept();

    await page.getByRole('link', { name: 'Log in' }).click();
    await expect(page.locator('#logInModalLabel')).toBeVisible();
    await page.locator('#loginusername').fill(username);
    await page.locator('#loginpassword').fill(password);
    await page.locator('#logInModal').getByRole('button', { name: 'Log in' }).click();

    await expect(page.getByRole('link', { name: new RegExp(`Welcome ${username}`) })).toBeVisible();
  });
});
