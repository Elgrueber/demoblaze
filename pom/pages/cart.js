export default class Cart {
    constructor(page) {
        this.page = page;
        this.placeOrderButton = this.page.getByRole('button', { name: 'Place Order' });
        this.cartItems = this.page.locator('#tbodyid tr');
        this.totalPrice = this.page.locator('#totalp');
        this.deleteButtons = this.page.locator('#tbodyid a');
    }

    async clickplaceOrder() {
        await this.placeOrderButton.click();
    }
    async getCartItemCount() {
        return await this.cartItems.count();
    }
    async getTotalPrice() {
        return await this.totalPrice.textContent();
    }
    async deleteFirstItem() {
        const firstDelete = this.deleteButtons.first();
        await firstDelete.click();
        await this.page.waitForTimeout(1000);
    }
}