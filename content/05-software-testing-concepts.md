# Software Testing Concepts

Before writing a single line of automation code, you must understand WHY we test software and what problem automation solves.

## Why Test?

- Catch bugs before users do
- Ensure new features do not break existing ones
- Build confidence to deploy faster
- Document expected application behavior

## Testing Pyramid

```text
       /\
      /E2E\ <- Few, slow, expensive
     /------\
    /Integration\ <- Some, medium speed
   /------------\
  / Unit Tests \ <- Many, fast, cheap
 /________________\
```

Unit tests test one function. Integration tests test how pieces work together. E2E (End-to-End) tests simulate a real user — this is where Playwright lives.

## Use Case: When to Automate

| Scenario | Automate? | Why |
| --- | --- | --- |
| Login with valid credentials | Yes | Run on every deploy |
| Exploratory testing new UI | No | Human judgment needed |
| Regression test of 50 pages | Yes | Too slow manually |
| One-off bug verification | No | Not worth the time |
| Cross-browser testing | Yes | Playwright excels here |
