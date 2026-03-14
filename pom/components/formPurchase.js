export default class FormPurchase {
    constructor(page) {
        this.page = page;
        this.nameInput = this.page.locator('#name');
        this.countryInput = this.page.locator('#country');
        this.cityInput = this.page.locator('#city');
        this.creditCardInput = this.page.locator('#card');
        this.monthInput = this.page.locator('#month');
        this.yearInput = this.page.locator('#year');
        this.purchaseButton = this.page.getByRole('button', { name: 'Purchase' });
    }

    async fillNameInput(name) {
        await this.nameInput.fill(name);
    }
    async fillCountryInput(country) {
        await this.countryInput.fill(country);
    }
    async fillCityInput(city) {
        await this.cityInput.fill(city);
    }
    async fillCreditCardInput(creditCard) {
        await this.creditCardInput.fill(creditCard);
    }
    async fillMonthInput(month) {
        await this.monthInput.fill(month);
    }
    async fillYearInput(year) {
        await this.yearInput.fill(year);
    }
    async clickPurchaseButton() {
        await this.purchaseButton.click();
    }

}