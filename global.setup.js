import { chromium } from '@playwright/test';
import path from 'path';
import { mkdir } from 'fs/promises';
import dotenv from 'dotenv';

dotenv.config({ quiet: true });

const authStatePath = path.resolve(process.cwd(), 'storage-state.json');

export default async function globalSetup(config) {
  const baseURL = String(
    config.use?.baseURL ||
      config.projects?.[0]?.use?.baseURL ||
      process.env.BASE_URL
  );

  const username = process.env.AUTH_USERNAME;
  const password = process.env.AUTH_PASSWORD;

  await mkdir(path.dirname(authStatePath), { recursive: true });

  const browser = await chromium.launch();
  const context = await browser.newContext({
    baseURL,
    storageState: { cookies: [], origins: [] },
  });
  const page = await context.newPage();

  await page.goto('/');
  await page.getByRole('link', { name: 'Sign up' }).click();
  await page.locator('#sign-username').fill(username);
  await page.locator('#sign-password').fill(password);
  const signUpDialogPromise = page.waitForEvent('dialog');
  await page.locator('#signInModal').getByRole('button', { name: 'Sign up' }).click();
  const signUpDialog = await signUpDialogPromise;
  const signUpMessage = signUpDialog.message();
  await signUpDialog.accept();

  if (!/Sign up successful\.|This user already exist\./i.test(signUpMessage)) {
    throw new Error(`Unexpected sign up response: ${signUpMessage}`);
  }

  await page.getByRole('link', { name: 'Log in' }).click();
  await page.locator('#loginusername').fill(username);
  await page.locator('#loginpassword').fill(password);
  await page.locator('#logInModal').getByRole('button', { name: 'Log in' }).click();
  await page.getByRole('link', { name: new RegExp(`Welcome ${username}`) }).waitFor();

  await context.storageState({ path: authStatePath });
  await browser.close();
}
