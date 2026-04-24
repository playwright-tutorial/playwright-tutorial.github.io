# Prompt Engineering

Prompt engineering is the skill of writing instructions for LLMs to get the best output. It is one of the highest-leverage skills in AI — small changes in wording can dramatically change the result.

## Zero-Shot Prompting

```text
// Just ask directly — no examples given
Prompt: "Write a Playwright test for a login page"

// Better zero-shot with context
Prompt: "You are an expert QA engineer.
Write a Playwright TypeScript test that:
- Goes to /login
- Fills email with user@test.com
- Fills password
- Clicks Submit
- Asserts URL changes to /dashboard
Use getByRole and getByLabel locators only."
```

## Few-Shot Prompting

```text
// Give examples to establish pattern
Prompt:
"Convert these test descriptions to Playwright code.
Follow the examples exactly.

Example 1:
Description: Click the Save button
Code: await page.getByRole("button", { name: "Save" }).click();

Example 2:
Description: Fill the Name field with Alice
Code: await page.getByLabel("Name").fill("Alice");

Now convert:
Description: Check that the success message is visible"
```

## Chain-of-Thought Prompting

```text
// Ask the model to reason step by step
Prompt:
"I have a test that is flaky — it fails randomly.
Think through the possible causes step by step,
then suggest how to fix each one.

The test clicks a button and then checks
if a modal appears. It passes 8 out of 10 times."

// Model will reason:
// Step 1: The element might not be ready...
// Step 2: Race condition between click and modal...
// Step 3: Solution: wait for modal with expect()...
```

## Role Prompting

```text
// Assign a role for better responses
System: "You are a Senior SDET with 10 years of
Playwright experience. You write clean, maintainable
tests following the Page Object Model pattern.
Always add meaningful comments."

User: "Write tests for an e-commerce checkout flow"
```
