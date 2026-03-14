import { test as base } from '@playwright/test'
import HomePage from './pom/pages/homePage'
import ProductPage from './pom/pages/productPage'
import ItemPage from './pom/pages/itemPage'
import Header from './pom/components/header'
import Cart from './pom/pages/cart'
import FormPurchase from './pom/components/formPurchase'
import LoginModal from './pom/pages/loginModal'
import SignupModal from './pom/pages/signupModal'
import ContactModal from './pom/pages/contactModal'

export const test = base.extend({
    /** @type { HomePage } */
    homePage: async ({ page }, use) => {
        await use(new HomePage(page));
    },
    /** @type { ProductPage } */
    productPage: async ({ page }, use) => {
        await use(new ProductPage(page));
    },
    /** @type { ItemPage } */
    itemPage: async ({ page }, use) => {
        await use(new ItemPage(page));
    },
    /** @type { Header } */
    header: async ({ page }, use) => {
        await use(new Header(page));
    },
    cart: async ({ page }, use) => {
        await use(new Cart(page));
    },
    formPurchase: async ({ page }, use) => {
        await use(new FormPurchase(page));
    },
    loginModal: async ({ page }, use) => {
        await use(new LoginModal(page));
    },
    signupModal: async ({ page }, use) => {
        await use(new SignupModal(page));
    },
    contactModal: async ({ page }, use) => {
        await use(new ContactModal(page));
    },
})