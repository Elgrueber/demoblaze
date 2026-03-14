import { expect } from '@playwright/test'

export default class Header {
    constructor(page) {
        this.page = page;
        this.homeLink = this.page.getByRole('link', { name: 'Home (current)' });
        this.cartLink = this.page.getByRole('link', { name: 'Cart', exact: true });
        this.loginLink = this.page.locator('#login2');
        this.signUpLink = this.page.locator('#signin2');
        this.logoutLink = this.page.locator('#logout2');
        this.usernameDisplay = this.page.locator('#nameofuser');
        this.contactLink = this.page.getByRole('link', { name: 'Contact' });
        this.aboutLink = this.page.getByRole('link', { name: 'About us' });
    }

    async clickHomeLink() {
        await this.homeLink.click();
    }
    async clickCartLink() {
        await this.cartLink.click();
    }
    async clickLoginLink() {
        await this.loginLink.click();
    }
    async clickSignUpLink() {
        await this.signUpLink.click();
    }
    async clickLogoutLink() {
        await this.logoutLink.click();
    }
    async getUsernameText() {
        return await this.usernameDisplay.textContent();
    }
    async clickContactLink() {
        await this.contactLink.click();
    }
    async clickAboutLink() {
        await this.aboutLink.click();
    }
}