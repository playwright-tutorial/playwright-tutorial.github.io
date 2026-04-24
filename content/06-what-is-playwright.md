# What is Playwright?

> Phase 2 — Playwright Core

Playwright is an open-source automation library created by Microsoft. It lets you control real browsers (Chrome, Firefox, Safari) programmatically — simulating exactly what a real user does.

## Playwright vs Other Tools

| Feature | Playwright | Selenium | Cypress |
| --- | --- | --- | --- |
| Browsers | Chrome, Firefox, Safari | Chrome, Firefox, Safari, IE | Chrome, Firefox, Edge |
| Speed | Very Fast | Slow | Fast |
| Auto-wait | Built-in | Manual waits needed | Built-in |
| API testing | Yes | No | Limited |
| Parallel | Native | Grid needed | Limited |
| Language | JS/TS/Python/Java/C# | Many | JS/TS only |
| MCP/AI | Yes (2024) | No | No |

## Installation

```bash
# Step 1: Create project folder
mkdir my-tests && cd my-tests

# Step 2: Initialize npm project
npm init -y

# Step 3: Install Playwright
npm init playwright@latest
# Choose: TypeScript, tests/ folder, GitHub Actions: No

# Step 4: Install browsers
npx playwright install

# Step 5: Run example tests
npx playwright test
```
