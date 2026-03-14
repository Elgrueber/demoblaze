import { expect } from '@playwright/test';
import { test } from '../fixtures';
import { BASE_URL, TEST_USERNAME, TEST_PASSWORD, purchaseData } from '../testData';

// Smoke tests run without pre-authenticated storage state
test.use({ storageState: { cookies: [], origins: [] } });

test.describe('Smoke Tests', () => {

    test('home page loads with correct title', async ({ page }) => {
        await page.goto(BASE_URL);
        await expect(page).toHaveTitle(/STORE/);
    });

    test('user can sign up with a new account', async ({ page, header, signupModal }) => {
        await page.goto(BASE_URL);
        const uniqueUser = `smoke_user_${Date.now()}`;
        await header.clickSignUpLink();
        let dialogMessage = '';
        page.once('dialog', async (dialog) => {
            dialogMessage = dialog.message();
            await dialog.accept();
        });
        await signupModal.signup(uniqueUser, TEST_PASSWORD);
        await page.waitForTimeout(1500);
        expect(dialogMessage).toContain('Sign up successful');
    });

    test('user can log in with valid credentials', async ({ page, header, loginModal }) => {
        await page.goto(BASE_URL);
        await header.clickLoginLink();
        await loginModal.login(TEST_USERNAME, TEST_PASSWORD);
        await expect(header.usernameDisplay).toBeVisible({ timeout: 10000 });
        const username = await header.getUsernameText();
        expect(username).toContain(TEST_USERNAME);
    });

    test('user can navigate to product categories', async ({ page, header, homePage }) => {
        await page.goto(BASE_URL);
        await homePage.clickLaptopButton();
        await page.waitForTimeout(1500);
        const count = await homePage.getProductCardCount();
        expect(count).toBeGreaterThan(0);
    });

    test('user can add a product to cart', async ({ page, homePage, productPage, itemPage, header }) => {
        await page.goto(BASE_URL);
        await homePage.clickLaptopButton();
        await productPage.clickLaptopItem();
        await expect(itemPage.addToCart).toBeVisible();
        await itemPage.clickAddToCart();
        await header.clickCartLink();
        await expect(page.locator('#tbodyid')).toBeVisible({ timeout: 10000 });
    });

    test('complete purchase flow end-to-end', async ({ page, homePage, productPage, itemPage, header, cart, formPurchase }) => {
        await page.goto(BASE_URL);
        await homePage.clickLaptopButton();
        await productPage.clickLaptopItem();
        await itemPage.clickAddToCart();
        await header.clickCartLink();
        await page.waitForSelector('#tbodyid', { timeout: 10000 });
        await cart.clickplaceOrder();
        await page.waitForSelector('#orderModal', { state: 'visible', timeout: 10000 });
        await formPurchase.fillForm(purchaseData);
        await formPurchase.clickPurchaseButton();
        await expect(page.locator('.sweet-alert')).toBeVisible({ timeout: 10000 });
    });

});
