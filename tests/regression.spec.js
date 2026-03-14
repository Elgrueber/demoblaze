import { expect } from '@playwright/test';
import { test } from '../fixtures';
import { BASE_URL, TEST_USERNAME, TEST_PASSWORD, purchaseData } from '../testData';

// ─────────────────────────────────────────────────────────────────────────────
// Navigation
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Navigation', () => {

    test('REG-001: home page loads and displays product grid', async ({ page }) => {
        await page.goto(BASE_URL);
        await expect(page).toHaveTitle(/STORE/);
        await expect(page.locator('#tbodyid')).toBeVisible({ timeout: 10000 });
    });

    test('REG-002: navbar contains Home, Contact, About us, Cart, Login, Sign up links', async ({ page }) => {
        await page.goto(BASE_URL);
        await expect(page.getByRole('link', { name: 'Home (current)' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'Contact' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'About us' })).toBeVisible();
        await expect(page.getByRole('link', { name: 'Cart', exact: true })).toBeVisible();
        await expect(page.locator('#login2')).toBeVisible();
        await expect(page.locator('#signin2')).toBeVisible();
    });

    test('REG-003: Home link returns to product grid from a category page', async ({ page, homePage }) => {
        await page.goto(BASE_URL);
        await homePage.clickLaptopButton();
        await page.waitForTimeout(1500);
        await page.getByRole('link', { name: 'Home (current)' }).click();
        await page.waitForTimeout(1500);
        await expect(page.locator('#tbodyid')).toBeVisible();
    });

    test('REG-004: Cart link navigates to the cart page', async ({ page, header }) => {
        await page.goto(BASE_URL);
        await header.clickCartLink();
        await expect(page).toHaveURL(/cart/);
    });

});

// ─────────────────────────────────────────────────────────────────────────────
// Category Browsing
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Category Browsing', () => {

    test('REG-005: Phones category shows products', async ({ page, homePage }) => {
        await page.goto(BASE_URL);
        await homePage.clickPhoneButton();
        await page.waitForTimeout(2000);
        const count = await homePage.getProductCardCount();
        expect(count).toBeGreaterThan(0);
    });

    test('REG-006: Laptops category shows products', async ({ page, homePage }) => {
        await page.goto(BASE_URL);
        await homePage.clickLaptopButton();
        await page.waitForTimeout(2000);
        const count = await homePage.getProductCardCount();
        expect(count).toBeGreaterThan(0);
    });

    test('REG-007: Monitors category shows products', async ({ page, homePage }) => {
        await page.goto(BASE_URL);
        await homePage.clickMonitorButton();
        await page.waitForTimeout(2000);
        const count = await homePage.getProductCardCount();
        expect(count).toBeGreaterThan(0);
    });

    test('REG-008: each product card shows a name and price', async ({ page, homePage }) => {
        await page.goto(BASE_URL);
        await page.waitForSelector('#tbodyid .card', { timeout: 10000 });
        const firstCard = page.locator('#tbodyid .card').first();
        await expect(firstCard.locator('.card-title')).toBeVisible();
        await expect(firstCard.locator('.card-block h5')).toBeVisible();
    });

    test('REG-009: clicking a product card opens the product detail page', async ({ page, homePage }) => {
        await page.goto(BASE_URL);
        await page.waitForSelector('#tbodyid .card', { timeout: 10000 });
        await page.locator('#tbodyid .card').first().getByRole('link').click();
        await expect(page.locator('.name')).toBeVisible({ timeout: 10000 });
    });

});

// ─────────────────────────────────────────────────────────────────────────────
// Product Detail Page
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Product Detail Page', () => {

    test('REG-010: product detail page shows product name', async ({ page, homePage, productPage, itemPage }) => {
        await page.goto(BASE_URL);
        await homePage.clickLaptopButton();
        await productPage.clickLaptopItem();
        await expect(page.locator('.name')).toBeVisible({ timeout: 10000 });
        const name = await itemPage.getProductName();
        expect(name).toBeTruthy();
    });

    test('REG-011: product detail page shows product price', async ({ page, homePage, productPage }) => {
        await page.goto(BASE_URL);
        await homePage.clickLaptopButton();
        await productPage.clickLaptopItem();
        await expect(page.locator('#lgtext h3').first()).toBeVisible({ timeout: 10000 });
    });

    test('REG-012: product detail page shows product description', async ({ page, homePage, productPage }) => {
        await page.goto(BASE_URL);
        await homePage.clickPhoneButton();
        await productPage.clickPhoneItem();
        await expect(page.locator('#lgtext p').first()).toBeVisible({ timeout: 10000 });
    });

    test('REG-013: product detail page shows Add to Cart button', async ({ page, homePage, productPage, itemPage }) => {
        await page.goto(BASE_URL);
        await homePage.clickLaptopButton();
        await productPage.clickLaptopItem();
        await expect(itemPage.addToCart).toBeVisible({ timeout: 10000 });
    });

    test('REG-014: Add to Cart button triggers confirmation dialog', async ({ page, homePage, productPage }) => {
        await page.goto(BASE_URL);
        await homePage.clickLaptopButton();
        await productPage.clickLaptopItem();
        await page.waitForSelector('a[onclick*="addToCart"]', { timeout: 10000 });
        let dialogMessage = '';
        page.once('dialog', async (dialog) => {
            dialogMessage = dialog.message();
            await dialog.accept();
        });
        await page.locator('a[onclick*="addToCart"]').click();
        await page.waitForTimeout(2000);
        expect(dialogMessage).toContain('Product added');
    });

    test('REG-015: monitor product detail page is accessible', async ({ page, homePage, productPage, itemPage }) => {
        await page.goto(BASE_URL);
        await homePage.clickMonitorButton();
        await productPage.clickMonitorItem();
        await expect(page.locator('.name')).toBeVisible({ timeout: 10000 });
        await expect(itemPage.addToCart).toBeVisible({ timeout: 10000 });
    });

});

// ─────────────────────────────────────────────────────────────────────────────
// Authentication (no pre-auth storage state)
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Authentication', () => {
    test.use({ storageState: { cookies: [], origins: [] } });

    test('REG-016: sign up with a new unique username succeeds', async ({ page, header, signupModal }) => {
        await page.goto(BASE_URL);
        const uniqueUser = `reg_user_${Date.now()}`;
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

    test('REG-017: sign up with an existing username shows error', async ({ page, header, signupModal }) => {
        await page.goto(BASE_URL);
        await header.clickSignUpLink();
        let dialogMessage = '';
        page.once('dialog', async (dialog) => {
            dialogMessage = dialog.message();
            await dialog.accept();
        });
        await signupModal.signup(TEST_USERNAME, TEST_PASSWORD);
        await page.waitForTimeout(1500);
        expect(dialogMessage).toContain('already exist');
    });

    test('REG-018: login with valid credentials shows username in navbar', async ({ page, header, loginModal }) => {
        await page.goto(BASE_URL);
        await header.clickLoginLink();
        await loginModal.login(TEST_USERNAME, TEST_PASSWORD);
        await expect(header.usernameDisplay).toBeVisible({ timeout: 10000 });
        const text = await header.getUsernameText();
        expect(text).toContain(TEST_USERNAME);
    });

    test('REG-019: login with wrong password shows error dialog', async ({ page, header, loginModal }) => {
        await page.goto(BASE_URL);
        await header.clickLoginLink();
        let dialogMessage = '';
        page.once('dialog', async (dialog) => {
            dialogMessage = dialog.message();
            await dialog.accept();
        });
        await loginModal.login(TEST_USERNAME, 'WrongPass999!');
        await page.waitForTimeout(2000);
        expect(dialogMessage).toBeTruthy();
    });

    test('REG-020: logout hides username and restores login/signup links', async ({ page, header, loginModal }) => {
        await page.goto(BASE_URL);
        await header.clickLoginLink();
        await loginModal.login(TEST_USERNAME, TEST_PASSWORD);
        await expect(header.usernameDisplay).toBeVisible({ timeout: 10000 });
        await header.clickLogoutLink();
        await expect(header.loginLink).toBeVisible({ timeout: 5000 });
        await expect(header.signUpLink).toBeVisible({ timeout: 5000 });
    });

});

// ─────────────────────────────────────────────────────────────────────────────
// Cart (uses authenticated storage state from global setup)
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Cart', () => {

    test('REG-021: cart page loads correctly', async ({ page, header }) => {
        await page.goto(BASE_URL);
        await header.clickCartLink();
        await expect(page).toHaveURL(/cart/);
        await expect(page.locator('#tbodyid')).toBeVisible({ timeout: 10000 });
    });

    test('REG-022: adding a phone to the cart works', async ({ page, homePage, productPage, itemPage, header }) => {
        await page.goto(BASE_URL);
        await homePage.clickPhoneButton();
        await productPage.clickPhoneItem();
        await itemPage.clickAddToCart();
        await header.clickCartLink();
        await expect(page.locator('#tbodyid')).toBeVisible({ timeout: 10000 });
        const itemCount = await page.locator('#tbodyid tr').count();
        expect(itemCount).toBeGreaterThan(0);
    });

    test('REG-023: adding a laptop to the cart works', async ({ page, homePage, productPage, itemPage, header }) => {
        await page.goto(BASE_URL);
        await homePage.clickLaptopButton();
        await productPage.clickLaptopItem();
        await itemPage.clickAddToCart();
        await header.clickCartLink();
        await expect(page.locator('#tbodyid')).toBeVisible({ timeout: 10000 });
        const itemCount = await page.locator('#tbodyid tr').count();
        expect(itemCount).toBeGreaterThan(0);
    });

    test('REG-024: cart displays total price', async ({ page, homePage, productPage, itemPage, header, cart }) => {
        await page.goto(BASE_URL);
        await homePage.clickLaptopButton();
        await productPage.clickLaptopItem();
        await itemPage.clickAddToCart();
        await header.clickCartLink();
        await expect(page.locator('#tbodyid')).toBeVisible({ timeout: 10000 });
        await page.waitForTimeout(1000);
        const total = await cart.getTotalPrice();
        expect(Number(total)).toBeGreaterThan(0);
    });

    test('REG-025: item can be deleted from cart', async ({ page, homePage, productPage, itemPage, header, cart }) => {
        await page.goto(BASE_URL);
        await homePage.clickLaptopButton();
        await productPage.clickLaptopItem();
        await itemPage.clickAddToCart();
        await header.clickCartLink();
        await expect(page.locator('#tbodyid')).toBeVisible({ timeout: 10000 });
        const countBefore = await cart.getCartItemCount();
        await cart.deleteFirstItem();
        await page.waitForTimeout(1500);
        const countAfter = await cart.getCartItemCount();
        expect(countAfter).toBeLessThan(countBefore);
    });

    test('REG-026: Place Order button is visible in the cart', async ({ page, homePage, productPage, itemPage, header, cart }) => {
        await page.goto(BASE_URL);
        await homePage.clickLaptopButton();
        await productPage.clickLaptopItem();
        await itemPage.clickAddToCart();
        await header.clickCartLink();
        await expect(cart.placeOrderButton).toBeVisible({ timeout: 10000 });
    });

});

// ─────────────────────────────────────────────────────────────────────────────
// Purchase Flow (uses authenticated storage state)
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Purchase Flow', () => {

    test('REG-027: Place Order opens the purchase form modal', async ({ page, homePage, productPage, itemPage, header, cart }) => {
        await page.goto(BASE_URL);
        await homePage.clickLaptopButton();
        await productPage.clickLaptopItem();
        await itemPage.clickAddToCart();
        await header.clickCartLink();
        await page.waitForSelector('#tbodyid', { timeout: 10000 });
        await cart.clickplaceOrder();
        await expect(page.locator('#orderModal')).toBeVisible({ timeout: 10000 });
    });

    test('REG-028: purchase form contains all required fields', async ({ page, homePage, productPage, itemPage, header, cart, formPurchase }) => {
        await page.goto(BASE_URL);
        await homePage.clickLaptopButton();
        await productPage.clickLaptopItem();
        await itemPage.clickAddToCart();
        await header.clickCartLink();
        await page.waitForSelector('#tbodyid', { timeout: 10000 });
        await cart.clickplaceOrder();
        await page.waitForSelector('#orderModal', { state: 'visible', timeout: 10000 });
        await expect(formPurchase.nameInput).toBeVisible();
        await expect(formPurchase.countryInput).toBeVisible();
        await expect(formPurchase.cityInput).toBeVisible();
        await expect(formPurchase.creditCardInput).toBeVisible();
        await expect(formPurchase.monthInput).toBeVisible();
        await expect(formPurchase.yearInput).toBeVisible();
    });

    test('REG-029: Cancel button closes the purchase form', async ({ page, homePage, productPage, itemPage, header, cart }) => {
        await page.goto(BASE_URL);
        await homePage.clickLaptopButton();
        await productPage.clickLaptopItem();
        await itemPage.clickAddToCart();
        await header.clickCartLink();
        await page.waitForSelector('#tbodyid', { timeout: 10000 });
        await cart.clickplaceOrder();
        await page.waitForSelector('#orderModal', { state: 'visible', timeout: 10000 });
        await page.locator('#orderModal').getByRole('button', { name: 'Close' }).click();
        await expect(page.locator('#orderModal')).toBeHidden({ timeout: 5000 });
    });

    test('REG-030: completing purchase shows success confirmation', async ({ page, homePage, productPage, itemPage, header, cart, formPurchase }) => {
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
        await expect(page.locator('.sweet-alert h2')).toContainText('Thank you for your purchase!');
    });

});

// ─────────────────────────────────────────────────────────────────────────────
// Contact & About
// ─────────────────────────────────────────────────────────────────────────────
test.describe('Contact and About', () => {
    test.use({ storageState: { cookies: [], origins: [] } });

    test('REG-031: Contact modal opens from the navbar', async ({ page, header }) => {
        await page.goto(BASE_URL);
        await header.clickContactLink();
        await expect(page.locator('#exampleModal')).toBeVisible({ timeout: 10000 });
    });

    test('REG-032: Contact form can be submitted and shows confirmation', async ({ page, header, contactModal }) => {
        await page.goto(BASE_URL);
        await header.clickContactLink();
        let dialogMessage = '';
        page.once('dialog', async (dialog) => {
            dialogMessage = dialog.message();
            await dialog.accept();
        });
        await contactModal.fillAndSend('test@example.com', 'Test User', 'This is a test message.');
        await page.waitForTimeout(1500);
        expect(dialogMessage).toContain('Thanks for the message');
    });

    test('REG-033: About us modal opens and contains content', async ({ page, header }) => {
        await page.goto(BASE_URL);
        await header.clickAboutLink();
        await expect(page.locator('#videoModal')).toBeVisible({ timeout: 10000 });
        await page.locator('#videoModal').getByRole('button', { name: 'Close' }).click();
    });

});
