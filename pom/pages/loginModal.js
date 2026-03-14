export default class LoginModal {
    constructor(page) {
        this.page = page;
        this.modal = this.page.locator('#logInModal');
        this.usernameInput = this.page.locator('#loginusername');
        this.passwordInput = this.page.locator('#loginpassword');
        this.loginButton = this.modal.getByRole('button', { name: 'Log in' });
        this.closeButton = this.modal.getByRole('button', { name: 'Close' });
    }

    async waitForVisible() {
        await this.usernameInput.waitFor({ state: 'visible' });
    }
    async login(username, password) {
        await this.waitForVisible();
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }
    async close() {
        await this.closeButton.click();
    }
}
