import { chromium } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.join(process.cwd(), '.env') });

const BASE_URL = process.env.BASE_URL || 'https://demoblaze.com';
const TEST_USERNAME = process.env.TEST_USERNAME || 'testuser_demoblaze';
const TEST_PASSWORD = process.env.TEST_PASSWORD || 'TestPass123!';
const STORAGE_STATE = path.join(process.cwd(), 'storageState.json');

export default async function globalSetup() {
    const browser = await chromium.launch();
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto(BASE_URL);

    // Open Sign up modal
    await page.click('#signin2');
    await page.waitForSelector('#sign-username', { state: 'visible' });
    await page.fill('#sign-username', TEST_USERNAME);
    await page.fill('#sign-password', TEST_PASSWORD);

    // Handle the alert dialog that appears after registration attempt
    // (either "Sign up successful." or "This user already exist.")
    page.once('dialog', async (dialog) => {
        await dialog.accept();
    });
    await page.locator('#signInModal').getByRole('button', { name: 'Sign up' }).click();
    await page.waitForTimeout(2000);

    // Close the sign-up modal if still open
    const signupModal = page.locator('#signInModal');
    if (await signupModal.isVisible()) {
        await page.locator('#signInModal').getByRole('button', { name: 'Close' }).click();
        await page.waitForTimeout(500);
    }

    // Open Login modal
    await page.click('#login2');
    await page.waitForSelector('#loginusername', { state: 'visible' });
    await page.fill('#loginusername', TEST_USERNAME);
    await page.fill('#loginpassword', TEST_PASSWORD);

    // Handle any unexpected dialog during login
    page.once('dialog', async (dialog) => {
        await dialog.accept();
    });
    await page.locator('#logInModal').getByRole('button', { name: 'Log in' }).click();

    // Wait for username to appear in the navbar (confirms successful login)
    await page.waitForSelector('#nameofuser', { timeout: 15000 });

    // Save the authenticated storage state
    await context.storageState({ path: STORAGE_STATE });

    await browser.close();
}
