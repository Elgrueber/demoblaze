export default class ContactModal {
    constructor(page) {
        this.page = page;
        this.modal = this.page.locator('#exampleModal');
        this.emailInput = this.page.locator('#recipient-email');
        this.nameInput = this.page.locator('#recipient-name');
        this.messageInput = this.page.locator('#message-text');
        this.sendButton = this.modal.getByRole('button', { name: 'Send message' });
        this.closeButton = this.modal.getByRole('button', { name: 'Close' });
    }

    async waitForVisible() {
        await this.emailInput.waitFor({ state: 'visible' });
    }
    async fillAndSend(email, name, message) {
        await this.waitForVisible();
        await this.emailInput.fill(email);
        await this.nameInput.fill(name);
        await this.messageInput.fill(message);
        await this.sendButton.click();
        await this.page.waitForTimeout(1000);
    }
    async close() {
        await this.closeButton.click();
    }
}
