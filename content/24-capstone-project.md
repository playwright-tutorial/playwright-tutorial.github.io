# Capstone Project

Build a complete, production-grade test automation framework from scratch. This project covers everything you have learned and is what you show in interviews.

## Project: E-Commerce Test Suite with AI

```text
project/
├── pages/
│   ├── LoginPage.ts
│   ├── ProductPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── tests/
│   ├── auth/login.spec.ts
│   ├── products/search.spec.ts
│   ├── cart/cart.spec.ts
│   └── checkout/payment.spec.ts
├── fixtures/custom-fixtures.ts
├── test-data/users.json
├── utils/api-helper.ts
├── .github/workflows/playwright.yml
├── playwright.config.ts
└── Dockerfile
```

## playwright.config.ts — Full Setup

```ts
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
testDir: "./tests",
timeout: 30_000,
retries: process.env.CI ? 2 : 0,
workers: process.env.CI ? 4 : 2,
reporter: [["html"], ["list"]],

use: {
baseURL: process.env.BASE_URL || "http://localhost:3000",
trace: "on-first-retry",
screenshot: "only-on-failure",
video: "retain-on-failure",
},

projects: [
{ name: "chromium", use: { ...devices["Desktop Chrome"] } },
{ name: "firefox", use: { ...devices["Desktop Firefox"] } },
{ name: "webkit", use: { ...devices["Desktop Safari"] } },
{ name: "mobile", use: { ...devices["iPhone 13"] } },
],
});
```

## What to Include in Your Portfolio

- 10+ test specs covering real user journeys
- Page Object Model with TypeScript interfaces
- API tests alongside UI tests
- GitHub Actions workflow running on every push
- Allure or HTML test report published to GitHub Pages
- README with architecture diagram and run instructions
