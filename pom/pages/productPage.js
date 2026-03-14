export default class ProductPage {
    constructor(page) {
        this.page = page;
        this.laptopItem = this.page.getByRole('link', { name: 'MacBook air' });
        this.monitorItem = this.page.getByRole('link', { name: 'Apple monitor 24' });
        this.phoneItem = this.page.getByRole('link', { name: 'Samsung galaxy s6' });
        this.productCards = this.page.locator('#tbodyid .card');
    }

    async clickLaptopItem() {
        await this.laptopItem.click();
    }
    async clickMonitorItem() {
        await this.monitorItem.click();
    }
    async clickPhoneItem() {
        await this.phoneItem.click();
    }
    async clickFirstProduct() {
        await this.page.waitForSelector('#tbodyid .card', { timeout: 10000 });
        await this.productCards.first().getByRole('link').click();
    }
    async getProductCardCount() {
        await this.page.waitForSelector('#tbodyid .card', { timeout: 10000 });
        return await this.productCards.count();
    }
}

