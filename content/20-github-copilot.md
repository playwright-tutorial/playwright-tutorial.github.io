# GitHub Copilot

GitHub Copilot is an AI pair programmer. It suggests code as you type, generates entire functions from comments, and can write Playwright tests from plain English descriptions.

## Setting Up Copilot

- Install "GitHub Copilot" extension in VS Code
- Sign in with GitHub account (requires subscription)
- Enable Copilot Chat for conversational AI in VS Code

## Copilot Writing Tests For You

```ts
// Just type this comment and press Tab...
// Test that the shopping cart correctly calculates
// total price including 18% GST

// Copilot suggests:
test("cart calculates total with GST", async ({ page }) => {
await page.goto("/shop");
await page.getByText("Add to Cart").first().click();
await page.goto("/cart");
const subtotal = await page.getByTestId("subtotal").textContent();
const gst = parseFloat(subtotal!) * 0.18;
const expected = (parseFloat(subtotal!) + gst).toFixed(2);
await expect(page.getByTestId("total")).toContainText(expected);
});
```

## Copilot Chat — Natural Language to Code

```text
// In VS Code Copilot Chat, type:
"Generate a Playwright test for user registration
that tests: valid signup, duplicate email error,
and password mismatch validation"

// Copilot generates all three test cases
// with proper assertions and error messages
```
