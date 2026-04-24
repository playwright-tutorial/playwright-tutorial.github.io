# SDET Role & GenAI in Testing

An SDET (Software Development Engineer in Test) writes both production code and test code. With AI skills added, you become one of the most in-demand profiles in the industry.

## SDET vs Manual Tester vs Automation Engineer

| Skill | Manual Tester | Automation QA | SDET |
| --- | --- | --- | --- |
| Exploratory testing | Yes | Some | Yes |
| Write automation code | No | Yes | Yes |
| Write production code | No | No | Yes |
| CI/CD pipelines | No | Basic | Yes |
| Test framework design | No | Some | Yes |
| LLM / AI skills | No | Rare | Yes (2025) |
| Salary (India) | 3-6 LPA | 6-12 LPA | 15-45 LPA |

## GenAI Superpowers for SDETs

- Auto-generate test cases from user stories using LLMs
- Self-healing locators — AI finds new selector when old one breaks
- Natural language test creation — "test the checkout flow"
- AI-powered visual testing — detect UI regressions automatically
- Generate test data intelligently using AI

## Self-Healing Locator Example

```ts
// When a locator breaks, AI suggests the fix
// Old: page.locator("#submit-btn") <- broken, ID changed

// AI analyzes the page DOM and suggests:
// page.getByRole("button", { name: "Submit" })
// Because: role-based locators are more stable

// Auto-heal with Copilot (comment-driven)
// TODO: this locator is broken, fix it
// page.locator("#old-broken-id").click()

// Copilot suggests based on page context:
await page.getByTestId("submit").click();
```
