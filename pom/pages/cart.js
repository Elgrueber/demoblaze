import { expect } from '@playwright/test'

export default class Cart {
    constructor(page) {
        this.page = page;
        this.placeOrderButton = this.page.getByRole('button', { name: 'Place Order' });
    }

    async clickplaceOrder() {
        await this.placeOrderButton.click();
    }
}