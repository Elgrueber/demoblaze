# Test Plan — DemoBlaze (https://demoblaze.com/)

## Overview

| Property | Value |
|---|---|
| Application | DemoBlaze Product Store |
| Base URL | https://demoblaze.com/ |
| Test Framework | Playwright |
| Test runner config | `playwright.config.js` |
| Auth setup | `global.setup.js` (registers/logs-in a shared user and saves `storage-state.json`) |
| Environment variables | `.env` — `BASE_URL`, `AUTH_USERNAME`, `AUTH_PASSWORD` |

---

## Test Suites

| Suite | File | Description |
|---|---|---|
| Smoke | `tests/smoke.spec.js` | Fast sanity checks – no pre-authenticated state |
| Regression | `tests/regression.spec.js` | Comprehensive functional coverage – no pre-authenticated state |
| End-to-End (POM) | `tests/e2etest.spec.js` | Full purchase flow using Page-Object Model with pre-authenticated state |

---

## Global Setup

**File:** `global.setup.js`

| Step | Action | Expected Result |
|---|---|---|
| 1 | Navigate to home page | Page loads successfully |
| 2 | Open Sign up modal | `#signInModalLabel` is visible |
| 3 | Fill credentials from `.env` (`AUTH_USERNAME`, `AUTH_PASSWORD`) | Fields populated |
| 4 | Click Sign up | Dialog message matches `Sign up successful.` or `This user already exist.` |
| 5 | Open Log in modal | `#logInModalLabel` is visible |
| 6 | Fill same credentials | Fields populated |
| 7 | Click Log in | `Welcome <username>` link appears in navigation |
| 8 | Save browser storage state | `storage-state.json` written to project root |

---

## Smoke Tests

**File:** `tests/smoke.spec.js`  
**Storage state:** Empty (unauthenticated)

| ID | Test Name | Steps | Expected Result |
|---|---|---|---|
| SM-01 | Homepage loads with core navigation | Navigate to `/` | Title contains "STORE"; Home, Contact, About us, and Cart links are visible |
| SM-02 | User can open a product details page | Navigate to `/`; click Laptops; click MacBook air | Heading "MacBook air" and "Add to cart" link are visible |
| SM-03 | Cart page is accessible | Navigate to `/`; click Cart | URL ends with `cart.html`; Place Order button is visible |
| SM-04 | User can sign up and log in | Navigate to `/`; open Sign up modal; fill unique credentials; submit; accept dialog; open Log in; fill credentials; submit | `Welcome <username>` link is visible in navigation |

---

## Regression Tests

**File:** `tests/regression.spec.js`  
**Storage state:** Empty (unauthenticated)

### Navigation & Layout

| ID | Test Name | Steps | Expected Result |
|---|---|---|---|
| RG-01 | Homepage title is visible | Navigate to `/` | Page title contains "STORE" |
| RG-02 | Top navigation links are visible | Navigate to `/` | Home, Contact, About us, Cart, Log in, and Sign up links are all visible |
| RG-03 | Category links are visible | Navigate to `/` | Phones, Laptops, and Monitors category links are visible |
| RG-04 | Logo returns user to home page | Navigate to `/`; open a product page; click PRODUCT STORE logo | Samsung galaxy s6 product link is visible (catalog reloaded) |
| RG-05 | Home link from Cart returns to catalog | Navigate to `/`; click Cart; click Home | Samsung galaxy s6 product link is visible |

### Catalog & Pagination

| ID | Test Name | Steps | Expected Result |
|---|---|---|---|
| RG-06 | Phones category shows phone products | Navigate to `/`; click Phones | Samsung galaxy s6 product link is visible |
| RG-07 | Laptops category shows laptop products | Navigate to `/`; click Laptops | MacBook air product link is visible |
| RG-08 | Monitors category shows monitor products | Navigate to `/`; click Monitors | Apple monitor product link is visible |
| RG-09 | Next pagination changes product list | Navigate to `/`; record first product name; click Next | First product name changes |
| RG-10 | Previous pagination returns toward first page | Navigate to `/`; click Next; click Previous | Samsung galaxy s6 is visible again |
| RG-11 | Product cards have image and price | Navigate to `/` | First card shows an image and a price containing "$" |
| RG-12 | Opening product details shows Add to cart | Navigate to `/`; click Samsung galaxy s6 | Product heading and "Add to cart" link are visible |

### Modals

| ID | Test Name | Steps | Expected Result |
|---|---|---|---|
| RG-13 | Sign up modal opens and closes | Navigate to `/`; click Sign up; click Close | Modal label becomes hidden |
| RG-14 | Log in modal opens and closes | Navigate to `/`; click Log in; click Close | Modal label becomes hidden |
| RG-20 | About us modal opens and can be closed | Navigate to `/`; click About us; click Close | `#videoModalLabel` becomes hidden |

### Authentication

| ID | Test Name | Steps | Expected Result |
|---|---|---|---|
| RG-15 | Sign up with unique user succeeds | Navigate to `/`; open Sign up modal; fill unique credentials; submit | Dialog message matches `Sign up successful.` |
| RG-16 | Login with existing user shows welcome | Sign up with unique credentials; log in with same credentials | `Welcome <username>` link is visible |
| RG-17 | Logout returns auth links | Sign up; log in; click Log out | Log in and Sign up links are visible again |
| RG-18 | Login with non-existing user shows validation alert | Navigate to `/`; open Log in; fill non-existent credentials; submit | Dialog message matches `User does not exist.` |

### Contacts

| ID | Test Name | Steps | Expected Result |
|---|---|---|---|
| RG-19 | Contact modal — send message works | Navigate to `/`; click Contact; fill email, name, message; click Send message | Dialog message matches `Thanks for the message` |

### Cart

| ID | Test Name | Steps | Expected Result |
|---|---|---|---|
| RG-21 | Adding one phone to cart shows in cart | Navigate to `/`; add Samsung galaxy s6; go to Cart | Cart row contains "Samsung galaxy s6" |
| RG-22 | Adding one laptop to cart shows in cart | Navigate to `/`; add MacBook air; go to Cart | Cart row contains "MacBook air" |
| RG-23 | Adding one monitor to cart shows in cart | Navigate to `/`; add Apple monitor; go to Cart | Cart row contains "Apple monitor" |
| RG-24 | Adding two products shows both in cart | Navigate to `/`; add Samsung galaxy s6; add Apple monitor; go to Cart | Both product rows visible |
| RG-25 | Deleting an item removes it from cart | Navigate to `/`; add Samsung galaxy s6; go to Cart; click Delete | Cart table has 0 rows |
| RG-27 | Cart total is numeric when item exists | Navigate to `/`; add Samsung galaxy s6; go to Cart | `#totalp` value is a number greater than 0 |

### Order / Purchase

| ID | Test Name | Steps | Expected Result |
|---|---|---|---|
| RG-26 | Place Order modal fields are visible | Add Samsung galaxy s6; go to Cart; click Place Order | Order modal is visible; Name, Country, City, Card, Month, Year fields are visible |
| RG-28 | Successful purchase shows confirmation title | Add Samsung galaxy s6; go to Cart; place order with valid data | "Thank you for your purchase!" heading is visible |
| RG-29 | Purchase confirmation has amount and card details | Add Apple monitor; go to Cart; complete purchase | Confirmation paragraph contains "Amount" and "Card Number" |
| RG-30 | Confirmation OK returns to normal state | Complete a purchase; click OK | "Thank you for your purchase!" heading is hidden |

---

## End-to-End (POM) Test

**File:** `tests/e2etest.spec.js`  
**Storage state:** `storage-state.json` (pre-authenticated user from global setup)

| ID | Test Name | Steps | Expected Result |
|---|---|---|---|
| E2E-01 | User can complete purchase using page objects | 1. Navigate to `/` and confirm "Welcome" link is visible (logged-in state).<br>2. Click Laptops category; click MacBook air; click Add to cart.<br>3. Navigate Home; click Monitors category; click Apple monitor 24; click Add to cart.<br>4. Navigate to Cart; confirm MacBook air and Apple monitor 24 rows are visible.<br>5. Click Place Order; confirm modal heading "Place order" is visible.<br>6. Fill Name "Elena", Country "USA", City "Miami", Credit card "1234123412341234", Month "03", Year "2025".<br>7. Click Purchase. | "Thank you for your purchase!" confirmation heading is visible; clicking OK dismisses it. |

---

## Test Data

| Variable | Source | Example |
|---|---|---|
| `AUTH_USERNAME` | `.env` | `testuser_demoblaze` |
| `AUTH_PASSWORD` | `.env` | `SecurePass123!` |
| Dynamic usernames | Generated at runtime | `reg_user_<timestamp>_a` |
| Credit card number | Hard-coded in tests | `1234123412341234` |
| Purchase name | Hard-coded in tests | `Regression User` / `Elena` |

---

## Entry / Exit Criteria

### Entry Criteria
- Application is accessible at `BASE_URL`.
- `.env` file contains valid `AUTH_USERNAME` and `AUTH_PASSWORD`.
- Node.js dependencies installed (`npm ci`).
- Playwright browsers installed (`npx playwright install --with-deps`).

### Exit Criteria
- All Smoke tests pass.
- All Regression tests pass (or known failures are documented with open issues).
- E2E POM test passes.
- No new P1/P2 defects introduced.

---

## How to Run

```bash
# Install dependencies
npm ci

# Install browsers
npx playwright install --with-deps

# Run all tests
npx playwright test

# Run only smoke tests
npx playwright test tests/smoke.spec.js

# Run only regression tests
npx playwright test tests/regression.spec.js

# Run e2e POM test
npx playwright test tests/e2etest.spec.js

# Open HTML report
npx playwright show-report
```
