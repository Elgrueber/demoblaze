import { expect } from '@playwright/test'

export default class ItemPage {
    constructor(page) {
        this.page = page;
        this.addToCart = this.page.getByRole('link', { name: 'Add to Cart' });
    }

    async clickAddToCart() {
        await this.addToCart.click();
    }
}