# QA-TechTest-SQA

# 🎭 Playwright E2E Automation – QA Tech Test

This repository contains **end-to-end automated tests** for a demo e-commerce site using **Playwright + TypeScript**.  
The project validates shopping workflows across different product categories (💖 Amor, 🎂 Cumpleaños), ensuring cart functionality and proper UI behavior.  

---

## 📂 Project Structure

- /tests
    - /e2e
        - amor.spec.ts # E2E flow: add & validate items in Amor category
        - cumple.spec.ts # E2E flow: add & remove items in Cumpleaños category
- /Screenshots # Before/After screenshots of cart states
- /pages # Page Object Models (POM)
    - AmorDetail.ts # Page Object for Amor product details
    - CartPage.ts # Page Object for Cart interactions
    - CumplePage.ts # Page Object for Cumpleaños products
    - HomePage.ts # Page Object for Home navigation
- playwright.config.ts # Playwright global configuration
- README.md # Documentation


---

## 🚀 Getting Started

### 1. Install dependencies
```npm install```

### 2. Run all tests

`npx playwright test`

### 3. Run a specific test file

`npx playwright test tests/e2e/amor.spec.ts`

### 4. Open HTML report

`npx playwright show-report`

## 🧩 Test Scenarios

✅ ***Amor Workflow***

- Navigate to Amor category
- Add two random products to the cart
- Validate item count in the mini-cart
- Validate that the product details match what has been added to the cart.

✅ ***Cumpleaños Workflow***

- Navigate to Cumpleaños category
- Randomly select and add an item to the cart
- Remove the item from the cart
- Validate empty-cart message

## 🔑 Key Features
- **Page Object Model (POM):** organized and reusable selectors & actions
- **Screenshots:** before/after cart states for debugging
- **Retry logic:** controlled use of test.retry for flaky scenarios (documented inline)

## 📸 Screenshots
Screenshots are automatically generated during the test execution and stored under /Screenshots.

- screenshotBefore.png → cart before deletion
- screenshotAfter.png → cart after deletion

## ⚙️ Configuration
The playwright.config.ts defines:

- Browsers (Chromium by default)
- Test directory
- Reporters (HTML)
- Timeout settings
- You can customize test retries, slow-motion, and headless mode there.

## HTML Report
![alt text](<Screenshot from 2025-08-23 15-04-13.png>)

## 👩‍💻 Author

**Diahan Caroll Hudgson**

QA Analyst | Manual & Automated Testing | Playwright | API Testing | SQL