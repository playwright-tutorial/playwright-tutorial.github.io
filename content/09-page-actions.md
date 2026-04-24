# Page Actions

Actions are things Playwright does on the page — clicking, typing, hovering, selecting. Playwright automatically waits for elements to be ready before acting.

```ts
// Click
await page.getByRole("button", { name: "Save" }).click();
await page.getByText("Terms").dblclick(); // double click
await page.getByText("Item").click({ button: "right" }); // right click

// Type / Fill
await page.getByLabel("Name").fill("Alice"); // clears then fills
await page.getByLabel("Name").type("Alice"); // types char by char
await page.getByLabel("Name").pressSequentially("Alice"); // simulates keyboard

// Clear input
await page.getByLabel("Name").clear();

// Select dropdown
await page.getByLabel("Country").selectOption("India");
await page.getByLabel("Size").selectOption({ label: "Large" });

// Checkbox & Radio
await page.getByLabel("Remember me").check();
await page.getByLabel("Remember me").uncheck();
await expect(page.getByLabel("Terms")).toBeChecked();

// Hover
await page.getByText("Menu").hover();

// Keyboard
await page.keyboard.press("Enter");
await page.keyboard.press("Tab");
await page.keyboard.down("Shift");

// File upload
await page.getByLabel("Upload").setInputFiles("./test-file.pdf");

// Navigation
await page.goto("https://example.com");
await page.goBack();
await page.goForward();
await page.reload();
```
