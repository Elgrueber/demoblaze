import { expect } from '@playwright/test'

export default class Header {
    constructor(page) {
        this.page = page;
        this.homeLink = this.page.getByRole('link', { name: 'Home (current)' })
        this.cartLink = this.page.getByRole('link', { name: 'Cart', exact: true })
    }

    async clickHomeLink() {
        await this.homeLink.click();
    }
    async clickCartLink() {
        await this.cartLink.click();
    }
}