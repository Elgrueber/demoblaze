import { expect } from '@playwright/test'

export default class ProductPage {
    constructor(page) {
        this.page = page;
        this.laptopItem = this.page.getByRole('link', { name: 'MacBook air' });
        this.monitorItem = this.page.getByRole('link', { name: 'Apple monitor' });
    }

    async clickLaptopItem() {
        await this.laptopItem.click();
    }
    async clickMonitorItem() {
        await this.monitorItem.click();
    }
}

