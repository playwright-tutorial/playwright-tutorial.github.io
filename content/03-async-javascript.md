# Async JavaScript

Every single Playwright action is asynchronous. Understanding async/await is not optional — it is the most critical concept for writing automation tests.

## The Problem: Why Async?

Browsers take time to load pages, click buttons, and fetch data. If JavaScript waited for each operation, everything would freeze. Async code lets your program continue while waiting.

## Promises

```js
// A Promise represents a future value
const promise = new Promise((resolve, reject) => {
setTimeout(() => resolve("Data loaded!"), 2000);
});

// .then() handles success
promise.then(data => console.log(data));
// After 2 seconds: "Data loaded!"
```

## async / await — The Modern Way

```ts
// async makes a function return a Promise
// await pauses until Promise resolves

async function fetchUser(id: number) {
const response = await fetch(`/api/users/${id}`);
const data = await response.json();
return data;
}

// Usage
const user = await fetchUser(1);
console.log(user.name);
```

## Error Handling with try/catch

```ts
async function loginTest(page: Page) {
try {
await page.goto("https://myapp.com/login");
await page.fill("#email", "user@test.com");
await page.click("#submit");
await page.waitForURL("**/dashboard");
console.log("Login successful");
} catch (error) {
console.error("Login failed:", error);
throw error; // re-throw so test fails
}
}
```

## Parallel Execution with Promise.all

```js
// Run multiple async tasks AT THE SAME TIME
const [user, products, orders] = await Promise.all([
fetchUser(1),
fetchProducts(),
fetchOrders(1),
]);

// In Playwright - navigate and wait simultaneously
await Promise.all([
page.waitForNavigation(),
page.click("#submit"),
]);
```
