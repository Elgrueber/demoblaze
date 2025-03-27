import { expect } from '@playwright/test'

export default class HomePage {
    constructor(page) {
        this.page = page;
        this.laptopButton = this.page.getByRole('link', { name: 'Laptops' });
        this.monitorButton = this.page.getByRole('link', { name: 'Monitors' });
    }

    async clickLaptopButton() {
        await this.laptopButton.click();
    }
    async clickMonitorButton() {
        await this.monitorButton.click();
    }
}