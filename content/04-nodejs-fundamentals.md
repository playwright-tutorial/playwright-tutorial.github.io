# Node.js Fundamentals

Node.js lets JavaScript run outside the browser — on your computer. Playwright runs on Node.js. Understanding Node.js basics helps you manage projects, read files, and set up environments.

## npm — Node Package Manager

```bash
# Initialize a new project
npm init -y

# Install Playwright
npm install @playwright/test

# Install a package
npm install dotenv

# Install dev-only package
npm install --save-dev typescript

# Run a script defined in package.json
npm test
npm run test:headed
```

## package.json — Project Config

```json
{
"name": "my-playwright-project",
"scripts": {
"test": "playwright test",
"test:headed": "playwright test --headed",
"test:ui": "playwright test --ui",
"report": "playwright show-report"
},
"dependencies": {
"@playwright/test": "^1.44.0"
}
}
```

## Reading Files & Environment Variables

```js
// Read a JSON test data file
import fs from "fs";

const rawData = fs.readFileSync("./data/users.json", "utf-8");
const users = JSON.parse(rawData);

// Environment variables (store secrets safely)
import dotenv from "dotenv";
dotenv.config();

const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const API_TOKEN = process.env.API_TOKEN || "";
```
