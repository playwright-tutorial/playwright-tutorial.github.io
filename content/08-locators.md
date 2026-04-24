# Locators — Finding Elements

A locator tells Playwright which element on the page to interact with. Choosing the right locator is one of the most important skills in automation.

## Recommended Locators (use these first)

```ts
// By role - best practice, matches accessibility tree
page.getByRole("button", { name: "Submit" })
page.getByRole("textbox", { name: "Email" })
page.getByRole("heading", { name: "Dashboard" })

// By label - great for form inputs
page.getByLabel("Username")
page.getByLabel("Password")

// By placeholder text
page.getByPlaceholder("Enter your email")

// By text content
page.getByText("Welcome back!")

// By test ID - most stable, set by developers
page.getByTestId("login-button")
// HTML: <button data-testid="login-button">
```

## Fallback Locators

```ts
// CSS selectors
page.locator("#submit-btn") // by ID
page.locator(".btn-primary") // by class
page.locator("input[type=email]") // by attribute

// XPath (use as last resort)
page.locator("//button[text()='Submit']")

// Chaining locators
page.locator(".login-form").getByRole("button")

// nth element
page.locator("li").nth(2) // 3rd item (0-indexed)
page.locator("li").first()
page.locator("li").last()
```

## Use Case: Login Form

```ts
test("user can log in", async ({ page }) => {
await page.goto("https://app.example.com/login");

// Using role + label locators (best practice)
await page.getByLabel("Email").fill("user@test.com");
await page.getByLabel("Password").fill("Secret123");
await page.getByRole("button", { name: "Sign in" }).click();

// Verify success
await expect(page.getByRole("heading", {
name: "Dashboard" })).toBeVisible();
});
```
