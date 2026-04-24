# TypeScript Basics

TypeScript is JavaScript with types added. It catches bugs before your code runs and is the standard language for Playwright projects in professional teams.

## Why TypeScript?

- Catches type errors at compile time, not runtime
- Autocomplete and IntelliSense in VS Code
- Self-documenting code — types act as documentation
- Industry standard for enterprise test automation

## Basic Types

```ts
// Explicit type annotations
let username: string = "Alice";
let age: number = 30;
let isActive: boolean = true;

// Arrays
let scores: number[] = [90, 85, 78];
let names: string[] = ["Bob", "Carol"];

// Function with typed params + return
function add(a: number, b: number): number {
return a + b;
}

// TypeScript infers types when obvious
let city = "Chennai"; // inferred: string
let count = 42; // inferred: number
```

## Interfaces — Defining Object Shapes

```ts
interface User {
id: number;
name: string;
email: string;
role?: string; // ? means optional
}

const user: User = {
id: 1,
name: "Alice",
email: "alice@test.com",
};

// Use in Playwright test data
interface LoginCredentials {
username: string;
password: string;
}

async function login(page: Page, creds: LoginCredentials) {
await page.fill("#username", creds.username);
await page.fill("#password", creds.password);
await page.click("#submit");
}
```

## Generics

```ts
// Generic function works with any type
function getFirst<T>(arr: T[]): T {
return arr[0];
}

getFirst<string>(["a", "b", "c"]); // "a"
getFirst<number>([1, 2, 3]); // 1

// Common in Playwright fixtures
async function getData<T>(url: string): Promise<T> {
const response = await fetch(url);
return response.json() as T;
}
```
