export default class ItemPage {
    constructor(page) {
        this.page = page;
        this.addToCart = this.page.getByRole('link', { name: 'Add to Cart' });
        this.productName = this.page.locator('.name');
        this.productPrice = this.page.locator('#lgtext h3').first();
        this.productDescription = this.page.locator('#lgtext p').first();
    }

    async clickAddToCart() {
        // Handle the "Product added" alert dialog
        this.page.once('dialog', async (dialog) => {
            await dialog.accept();
        });
        await this.addToCart.click();
        await this.page.waitForTimeout(1000);
    }
    async getProductName() {
        return await this.productName.textContent();
    }
    async getProductPrice() {
        return await this.productPrice.textContent();
    }
}