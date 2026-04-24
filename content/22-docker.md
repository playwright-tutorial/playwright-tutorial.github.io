# Docker & Playwright in Docker

Docker packages your app and its dependencies into a container — a self-contained box that runs identically everywhere. This solves "it works on my machine" problems in CI/CD.

## Key Concepts

- Image: Blueprint for a container (like a class)
- Container: Running instance of an image (like an object)
- Dockerfile: Instructions to build an image
- docker-compose: Run multiple containers together

## Playwright Dockerfile

```dockerfile
# Dockerfile
FROM mcr.microsoft.com/playwright:v1.44.0-jammy

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy test files
COPY . .

# Run tests
CMD ["npx", "playwright", "test"]

# Build and run
# docker build -t my-tests .
# docker run my-tests
```
