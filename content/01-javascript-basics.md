# JavaScript Basics

> Phase 1 — Programming & Testing Foundations

JavaScript is the programming language of the web and the foundation of all modern automation tools including Playwright. Every Playwright test you write will use JavaScript or TypeScript, so a solid understanding of the basics is essential before anything else.

## Variables

Variables store data. JavaScript has three ways to declare them:

```js
// var - old way, avoid it
var name = "Alice";

// let - use for values that change
let score = 0;
score = 10; // allowed

// const - use for values that do not change
const MAX_RETRIES = 3;
// MAX_RETRIES = 5; // ERROR - cannot reassign
```

Tip: Always prefer const. Use let only when you need to reassign. Never use var in modern code.

## Data Types

```js
const text = "Hello World"; // String
const count = 42; // Number
const price = 9.99; // Number (decimals too)
const isReady = true; // Boolean
const nothing = null; // Null
let notSet; // Undefined
const user = { name: "Bob", age: 25 }; // Object
const colors = ["red", "green", "blue"]; // Array
```

## Functions

```js
// Traditional function
function greet(name) {
return "Hello, " + name;
}

// Arrow function (modern, preferred)
const greet = (name) => "Hello, " + name;

// Arrow with multiple lines
const add = (a, b) => {
const result = a + b;
return result;
};

console.log(greet("Alice")); // Hello, Alice
console.log(add(3, 4)); // 7
```

## Arrays & Loops

```js
const fruits = ["apple", "banana", "mango"];

// for...of loop (clean, modern)
for (const fruit of fruits) {
console.log(fruit);
}

// forEach method
fruits.forEach((fruit, index) => {
console.log(index, fruit);
});

// map - transform array
const upper = fruits.map(f => f.toUpperCase());
// ["APPLE", "BANANA", "MANGO"]

// filter - keep matching items
const long = fruits.filter(f => f.length > 5);
// ["banana", "mango"]
```

## Objects

```js
const user = {
name: "Alice",
age: 30,
email: "alice@example.com",
greet() {
return `Hi, I am ${this.name}`;
}
};

// Access properties
console.log(user.name); // Alice
console.log(user["email"]); // alice@example.com
console.log(user.greet()); // Hi, I am Alice

// Destructuring (very common in Playwright)
const { name, age } = user;
console.log(name, age); // Alice 30
```

## Use Case in Playwright

Everything above is used constantly in Playwright tests. Here is a preview of what real test code looks like:

```js
// A simple Playwright test (preview)
const urls = ["/login", "/dashboard", "/profile"];

for (const path of urls) {
await page.goto("https://myapp.com" + path);
const title = await page.title();
console.log(path, "->", title);
}
```
