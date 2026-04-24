# Writing Your First Test

A Playwright test has three parts: arrange (set up), act (do things), and assert (verify). Let us write a real test from scratch.

## Your First Test File

```ts
// tests/first.spec.ts
import { test, expect } from "@playwright/test";

test("homepage has correct title", async ({ page }) => {
// ARRANGE: navigate to the page
await page.goto("https://playwright.dev");

// ACT: (nothing to do for this simple test)

// ASSERT: check the page title
await expect(page).toHaveTitle(/Playwright/);
});

test("get started link works", async ({ page }) => {
await page.goto("https://playwright.dev");

// Find and click the link
await page.getByRole("link", { name: "Get started" }).click();

// Verify we landed on the right page
await expect(page).toHaveURL(/intro/);
});
```

## Running Tests

```bash
# Run all tests
npx playwright test

# Run with browser visible
npx playwright test --headed

# Run a specific file
npx playwright test tests/first.spec.ts

# Run in interactive UI mode
npx playwright test --ui

# Show HTML report after run
npx playwright show-report
```
