# Network Interception

Playwright can intercept, mock, and modify network requests. This lets you test UI with controlled API responses — even error scenarios.

```ts
// Mock an API response
test("shows products from API", async ({ page }) => {
// Intercept before navigating
await page.route("**/api/products", async route => {
await route.fulfill({
status: 200,
contentType: "application/json",
body: JSON.stringify([
{ id: 1, name: "Test Product", price: 99 }
]),
});
});

await page.goto("/products");
await expect(page.getByText("Test Product")).toBeVisible();
});

// Simulate API error
test("shows error when API fails", async ({ page }) => {
await page.route("**/api/products", route =>
route.fulfill({ status: 500, body: "Server Error" })
);

await page.goto("/products");
await expect(page.getByText("Something went wrong")).toBeVisible();
});

// Block all image requests (speed up tests)
await page.route("**/*.{png,jpg,jpeg,gif,svg}", r => r.abort());
```
