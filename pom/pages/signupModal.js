export default class SignupModal {
    constructor(page) {
        this.page = page;
        this.modal = this.page.locator('#signInModal');
        this.usernameInput = this.page.locator('#sign-username');
        this.passwordInput = this.page.locator('#sign-password');
        this.signupButton = this.modal.getByRole('button', { name: 'Sign up' });
        this.closeButton = this.modal.getByRole('button', { name: 'Close' });
    }

    async waitForVisible() {
        await this.usernameInput.waitFor({ state: 'visible' });
    }
    async signup(username, password) {
        await this.waitForVisible();
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.signupButton.click();
        await this.page.waitForTimeout(1500);
    }
    async close() {
        await this.closeButton.click();
    }
}
