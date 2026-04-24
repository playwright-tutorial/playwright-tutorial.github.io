# Assertions

Assertions verify that the application behaves correctly. Playwright has smart auto-retrying assertions — they keep checking until the condition is true or timeout expires.

```ts
// Page-level assertions
await expect(page).toHaveTitle("My App");
await expect(page).toHaveURL("https://app.com/dashboard");

// Element visibility
await expect(page.getByText("Welcome")).toBeVisible();
await expect(page.getByText("Error")).toBeHidden();
await expect(page.getByRole("button")).toBeEnabled();
await expect(page.getByRole("button")).toBeDisabled();

// Text content
await expect(page.getByTestId("total")).toHaveText("$49.99");
await expect(page.getByTestId("msg")).toContainText("success");

// Input values
await expect(page.getByLabel("Email")).toHaveValue("alice@test.com");

// Count elements
await expect(page.locator("li")).toHaveCount(5);

// Attribute
await expect(page.getByRole("img")).toHaveAttribute("alt", "Logo");

// Negative assertions
await expect(page.getByText("Error")).not.toBeVisible();

// Soft assertions (collect all failures)
await expect.soft(page.getByText("Title")).toBeVisible();
await expect.soft(page.getByText("Price")).toBeVisible();
// Test continues even if first assertion fails
```
