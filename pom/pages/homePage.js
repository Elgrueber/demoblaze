import { expect } from '@playwright/test'

export default class HomePage {
    constructor(page) {
        this.page = page;
        this.phoneButton = this.page.getByRole('link', { name: 'Phones' });
        this.laptopButton = this.page.getByRole('link', { name: 'Laptops' });
        this.monitorButton = this.page.getByRole('link', { name: 'Monitors' });
        this.productCards = this.page.locator('#tbodyid .card');
    }

    async clickPhoneButton() {
        await this.phoneButton.click();
    }
    async clickLaptopButton() {
        await this.laptopButton.click();
    }
    async clickMonitorButton() {
        await this.monitorButton.click();
    }
    async getProductCardCount() {
        await this.page.waitForSelector('#tbodyid .card', { timeout: 10000 });
        return await this.productCards.count();
    }
}