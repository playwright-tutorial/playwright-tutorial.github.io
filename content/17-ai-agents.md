# AI Agents

An AI agent is an LLM that can take actions — not just answer questions. It uses tools (functions), makes decisions, and loops until a task is complete. This is the frontier of AI in 2024–2025.

## Agent Components

- Brain: The LLM (GPT-4, Claude, etc.)
- Tools: Functions the agent can call (search, code execution, browser)
- Memory: Short-term (conversation) and long-term (vector DB)
- Planning: Breaking tasks into subtasks (ReAct, Chain-of-Thought)

## ReAct Pattern — Reason + Act

```text
// The agent loops: Thought -> Action -> Observation

Thought: I need to test the login page.
First I should navigate to it.

Action: browser.goto("https://app.com/login")

Observation: Page loaded. Has email and password fields.

Thought: Now I should fill in the credentials.

Action: browser.fill("#email", "user@test.com")

Observation: Email field filled.

... continues until task complete
```

## Building a Simple Agent

```ts
const tools = [
{
name: "run_playwright_test",
description: "Run a Playwright test and return results",
parameters: { testCode: "string" }
},
{
name: "read_file",
description: "Read a file from the project",
parameters: { path: "string" }
}
];

async function runAgent(task: string) {
let messages = [{ role: "user", content: task }];

while (true) {
const res = await llm.chat({ messages, tools });
if (res.finish_reason === "stop") break; // done

// Execute the tool the agent requested
const toolResult = await executeTool(res.tool_call);

// Feed result back to agent
messages.push({ role: "tool", content: toolResult });
}
}
```
