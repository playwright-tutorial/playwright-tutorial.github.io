# MCP & Playwright MCP

Model Context Protocol (MCP) is an open standard by Anthropic that lets AI models connect to tools and data sources in a standardized way. Playwright MCP lets an AI agent control a real browser.

## What is MCP?

Before MCP, every AI tool integration was custom-built. MCP standardizes how AI models talk to external tools — like a USB standard, but for AI.

## Playwright MCP — AI Controls the Browser

```text
# Install Playwright MCP server
npm install @playwright/mcp

// Configure in your AI agent (e.g. Claude Desktop)
// mcp_config.json
{
"servers": {
"playwright": {
"command": "npx",
"args": ["@playwright/mcp"]
}
}
}

// Now you can tell Claude:
// "Go to amazon.in and find the price of iPhone 15"
// Claude will literally control a browser and do it
```

## Use Cases for Playwright MCP

- AI agent that automatically tests your website after each deploy
- Bug reproduction: describe a bug, agent reproduces it
- Auto-generate test scripts by watching agent navigate your app
- AI-powered web scraping with natural language instructions
