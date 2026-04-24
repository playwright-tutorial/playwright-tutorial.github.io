# Page Object Model (POM)

The Page Object Model is a design pattern that organizes your tests. Instead of putting locators directly in tests, you create a class for each page. This makes tests readable, maintainable, and reusable.

## Without POM — Messy

```ts
// BAD - locators scattered everywhere
test("login", async ({ page }) => {
await page.goto("/login");
await page.locator("#email").fill("user@test.com");
await page.locator("#pass").fill("secret");
await page.locator(".btn-login").click();
await expect(page.locator(".dashboard-title")).toBeVisible();
});
```

## With POM — Clean & Maintainable

```ts
// pages/LoginPage.ts
import { Page, Locator } from "@playwright/test";

export class LoginPage {
readonly page: Page;
readonly email: Locator;
readonly password: Locator;
readonly submit: Locator;

constructor(page: Page) {
this.page = page;
this.email = page.getByLabel("Email");
this.password = page.getByLabel("Password");
this.submit = page.getByRole("button", { name: "Sign in" });
}

async goto() { await this.page.goto("/login"); }

async login(email: string, password: string) {
await this.email.fill(email);
await this.password.fill(password);
await this.submit.click();
}
}

// tests/login.spec.ts
import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";

test("user can log in", async ({ page }) => {
const loginPage = new LoginPage(page);
await loginPage.goto();
await loginPage.login("user@test.com", "Secret123");
await expect(page).toHaveURL(/dashboard/);
});
```
