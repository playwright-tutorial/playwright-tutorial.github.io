# Data-Driven Testing

> Phase 3 — Playwright + TypeScript Advanced

Run the same test logic with multiple sets of data. This dramatically increases coverage without duplicating code.

```ts
// tests/login.spec.ts
import { test, expect } from "@playwright/test";

const testCases = [
{ email: "admin@test.com", pass: "Admin123", role: "admin", expectURL: "/admin" },
{ email: "user@test.com", pass: "User123", role: "user", expectURL: "/home" },
{ email: "guest@test.com", pass: "Guest123", role: "guest", expectURL: "/guest" },
];

for (const tc of testCases) {
test(`${tc.role} can login and lands on ${tc.expectURL}`, async ({ page }) => {
await page.goto("/login");
await page.getByLabel("Email").fill(tc.email);
await page.getByLabel("Password").fill(tc.pass);
await page.getByRole("button", { name: "Sign in" }).click();
await expect(page).toHaveURL(new RegExp(tc.expectURL));
});
}
```

## Loading Data from JSON File

```ts
// test-data/products.json
// [{ "name": "Laptop", "price": "999", "sku": "LAP001" }, ...]

import testData from "../test-data/products.json";

for (const product of testData) {
test(`product ${product.sku} displays correctly`, async ({ page }) => {
await page.goto(`/products/${product.sku}`);
await expect(page.getByTestId("product-name")).toHaveText(product.name);
await expect(page.getByTestId("price")).toContainText(product.price);
});
}
```
