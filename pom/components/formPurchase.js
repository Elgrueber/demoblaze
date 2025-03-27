import { expect } from '@playwright/test'

export default class FormPurchase {
    constructor(page) {
        this.page = page;
        this.nameInput = this.page.getByRole('textbox', { name: 'Total: Name:' })
        this.countryInput = this.page.getByRole('textbox', { name: 'Total: Country:' })
        this.cityInput = this.page.getByRole('textbox', { name: 'City:' }).click();
        this.creditCardInput = this.page.getByRole('textbox', { name: 'Credit card:' }).click();
        this.monthInput = this.page.getByRole('textbox', { name: 'Month:' }).click();
        this.yearInput = this.page.getByRole('textbox', { name: 'Year:' }).click();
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