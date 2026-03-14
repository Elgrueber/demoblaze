# Test Plan – DemoBlaze Store

## 1. Scope

End-to-end and regression test coverage for the DemoBlaze demo e-commerce application at  
**https://demoblaze.com**

---

## 2. Test Environment

| Setting       | Value                         |
|---------------|-------------------------------|
| Browser       | Chromium (Desktop Chrome)     |
| Framework     | Playwright (v1.51+)           |
| Test Runner   | `npx playwright test`         |
| Base URL      | Configured via `.env`         |
| Test User     | Configured via `.env`         |

### Setup

1. Copy `.env.example` to `.env` and fill in credentials.
2. Install dependencies: `npm install`
3. Install browsers: `npx playwright install`
4. Run all tests: `npx playwright test`

The global setup (`global-setup.js`) automatically registers the test user (if not already
registered) and saves an authenticated session to `storageState.json`.

---

## 3. Test Files

| File                           | Description                                         |
|-------------------------------|-----------------------------------------------------|
| `tests/smoke.spec.js`          | Core happy-path smoke tests (5 tests)               |
| `tests/regression.spec.js`     | Full regression suite (33 tests, REG-001–REG-033)   |
| `tests/e2etest.spec.js`        | Original end-to-end purchase flow test              |

---

## 4. Smoke Test Cases

| ID     | Title                                        | Priority |
|--------|----------------------------------------------|----------|
| SM-001 | Home page loads with correct title           | High     |
| SM-002 | User can sign up with a new account          | High     |
| SM-003 | User can log in with valid credentials       | High     |
| SM-004 | User can navigate to product categories      | High     |
| SM-005 | User can add a product to cart               | High     |
| SM-006 | Complete purchase flow end-to-end            | High     |

---

## 5. Regression Test Cases

### 5.1 Navigation

| ID      | Title                                                                | Priority |
|---------|----------------------------------------------------------------------|----------|
| REG-001 | Home page loads and displays product grid                            | High     |
| REG-002 | Navbar contains Home, Contact, About us, Cart, Login, Sign up links  | High     |
| REG-003 | Home link returns to product grid from a category page               | Medium   |
| REG-004 | Cart link navigates to the cart page                                 | Medium   |

### 5.2 Category Browsing

| ID      | Title                                            | Priority |
|---------|--------------------------------------------------|----------|
| REG-005 | Phones category shows products                   | High     |
| REG-006 | Laptops category shows products                  | High     |
| REG-007 | Monitors category shows products                 | High     |
| REG-008 | Each product card shows a name and price         | Medium   |
| REG-009 | Clicking a product card opens the detail page    | High     |

### 5.3 Product Detail Page

| ID      | Title                                                 | Priority |
|---------|-------------------------------------------------------|----------|
| REG-010 | Product detail page shows product name               | High     |
| REG-011 | Product detail page shows product price              | High     |
| REG-012 | Product detail page shows product description        | Medium   |
| REG-013 | Product detail page shows Add to Cart button         | High     |
| REG-014 | Add to Cart button triggers confirmation dialog      | High     |
| REG-015 | Monitor product detail page is accessible            | Medium   |

### 5.4 Authentication

| ID      | Title                                                          | Priority |
|---------|----------------------------------------------------------------|----------|
| REG-016 | Sign up with a new unique username succeeds                   | High     |
| REG-017 | Sign up with an existing username shows error                 | High     |
| REG-018 | Login with valid credentials shows username in navbar         | High     |
| REG-019 | Login with wrong password shows error dialog                  | High     |
| REG-020 | Logout hides username and restores login/signup links         | High     |

### 5.5 Cart

| ID      | Title                                        | Priority |
|---------|----------------------------------------------|----------|
| REG-021 | Cart page loads correctly                    | High     |
| REG-022 | Adding a phone to the cart works             | High     |
| REG-023 | Adding a laptop to the cart works            | High     |
| REG-024 | Cart displays total price                    | Medium   |
| REG-025 | Item can be deleted from cart                | High     |
| REG-026 | Place Order button is visible in the cart    | High     |

### 5.6 Purchase Flow

| ID      | Title                                                | Priority |
|---------|------------------------------------------------------|----------|
| REG-027 | Place Order opens the purchase form modal            | High     |
| REG-028 | Purchase form contains all required fields           | High     |
| REG-029 | Cancel button closes the purchase form               | Medium   |
| REG-030 | Completing purchase shows success confirmation       | High     |

### 5.7 Contact & About

| ID      | Title                                                | Priority |
|---------|------------------------------------------------------|----------|
| REG-031 | Contact modal opens from the navbar                  | Medium   |
| REG-032 | Contact form can be submitted and shows confirmation | Medium   |
| REG-033 | About us modal opens and contains content            | Low      |

---

## 6. Page Object Model (POM) Structure

```
pom/
  components/
    header.js         – Navbar links: Home, Cart, Login, Sign up, Logout, Contact, About
    formPurchase.js   – Purchase order form fields and submit button
  pages/
    homePage.js       – Category buttons (Phones, Laptops, Monitors) and product grid
    productPage.js    – Product listing items by name
    itemPage.js       – Product detail: name, price, description, Add to Cart
    cart.js           – Cart items table, total price, delete, Place Order button
    loginModal.js     – Login modal: username, password, Log in button
    signupModal.js    – Sign-up modal: username, password, Sign up button
    contactModal.js   – Contact modal: email, name, message, Send button
```

---

## 7. Global Setup

`global-setup.js` runs once before the test suite:

1. Opens a fresh browser session
2. Registers the test user (skips if user already exists)
3. Logs in with the test user credentials
4. Saves the authenticated storage state to `storageState.json`

Tests that require authentication (Cart, Purchase Flow) use this saved state automatically.  
Tests that must start unauthenticated (Authentication tests, Contact/About) override the storage
state with `test.use({ storageState: { cookies: [], origins: [] } })`.

---

## 8. Out of Scope

- API / backend testing
- Performance / load testing
- Cross-browser testing (currently Chromium only)
- Mobile viewports
- Accessibility audits
