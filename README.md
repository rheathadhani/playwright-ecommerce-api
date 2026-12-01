# Playwright E-commerce API Automation

API automation framework for the [AutomationExercise](https://automationexercise.com/) e-commerce platform, built with **Playwright Test** and **JavaScript**.

It covers the product, brand, search, authentication and account APIs documented at [automationexercise.com/api_list](https://automationexercise.com/api_list), using a modular service-class architecture with fixtures, shared validators and automatic test-data cleanup.

> This is an API-only project. There is no UI automation.

---

## Table of Contents

- [Tech Stack](#tech-stack)
- [Framework Architecture](#framework-architecture)
- [API Test Coverage](#api-test-coverage)
- [Key Finding: HTTP Status vs. Response Body](#key-finding-http-status-vs-response-body)
- [Installation](#installation)
- [Running the Tests](#running-the-tests)
- [Reports](#reports)

---

## Tech Stack

| Tool | Purpose |
|---|---|
| JavaScript (ES6+) / Node.js | Language and runtime |
| Playwright Test | Test runner and assertions |
| Playwright `APIRequestContext` | HTTP client for API calls |
| dotenv | Environment configuration |
| Playwright HTML and JSON reporters | Test reporting |
| Git / GitHub | Version control |

---

## Framework Architecture

The framework separates **how a request is made** from **what a test checks**.

```
Test spec  ──uses──▶  Fixture  ──provides──▶  Service class  ──calls──▶  API
(assertions)         (setup/teardown)        (request logic)          (endpoints)
```

- **Service classes** (`services/`) wrap one API area each, for example `ProductService.getAllProducts()`. Tests never build URLs or payloads by hand.
- **Fixtures** (`fixtures/index.js`) hand ready-made services to tests and manage a throwaway user account (create before the test, delete after).
- **Endpoint config** (`config/endpoints.js`) holds every API path in one place.
- **Validators** (`utils/responseValidator.js`) hold the shared assertions for status codes, response codes, messages and field types.
- **Data factory** (`utils/dataFactory.js`, `data/accountData.js`) generates unique emails and account payloads so tests never collide, even when run in parallel.

---

## API Test Coverage

15 scenarios: 14 from the official API list, plus 1 custom negative test.

| # | Scenario | Method | Endpoint | Module |
|---|---|---|---|---|
| 1 | Get all products list | GET | `/api/productsList` | Products |
| 2 | POST to products list (unsupported method) | POST | `/api/productsList` | Products |
| 3 | Get all brands list | GET | `/api/brandsList` | Brands |
| 4 | PUT to brands list (unsupported method) | PUT | `/api/brandsList` | Brands |
| 5 | Search product with valid term | POST | `/api/searchProduct` | Products |
| 6 | Search product without `search_product` | POST | `/api/searchProduct` | Products |
| 7 | Verify login with valid credentials | POST | `/api/verifyLogin` | Authentication |
| 8 | Verify login without email | POST | `/api/verifyLogin` | Authentication |
| 9 | DELETE to verify login (unsupported method) | DELETE | `/api/verifyLogin` | Authentication |
| 10 | Verify login with invalid credentials | POST | `/api/verifyLogin` | Authentication |
| 11 | Create user account | POST | `/api/createAccount` | Accounts |
| 12 | Delete user account | DELETE | `/api/deleteAccount` | Accounts |
| 13 | Update user account | PUT | `/api/updateAccount` | Accounts |
| 14 | Get user detail by email | GET | `/api/getUserDetailByEmail` | Accounts |
| 15 | **Custom:** get user detail without email | GET | `/api/getUserDetailByEmail` | Accounts |

Each test validates, where applicable: HTTP status, `responseCode` and `message` in the body, JSON structure, and required fields with their data types.

Tests are tagged `@smoke` (critical paths) and `@regression` (full coverage) so subsets can be run on demand.

---

## Key Finding: HTTP Status vs. Response Body

While probing the live API, I found that it **returns HTTP `200` for every outcome**, including errors. The real result is reported in the JSON body as `responseCode`. This differs from the documentation, which lists 400, 404 and 201 as HTTP status codes.

| Scenario | Documented | Observed HTTP status | Observed body |
|---|---|---|---|
| Search without `search_product` (API 6) | 400 | 200 | `responseCode: 400` |
| Verify login with invalid user (API 10) | 404 | 200 | `responseCode: 404`, "User not found!" |
| Create account (API 11) | 201 | 200 | `responseCode: 201`, "User created!" |
| Get user detail without email (API 15) | not documented | 200 | `responseCode: 400`, "Bad request, email parameter is missing in GET request." |

Also, the `Content-Type` header is `text/html` even though the body is JSON, so the framework reads the body as text and parses it itself (`parseBody` in `utils/responseValidator.js`).

**How the tests handle this:** each test checks both layers.

1. The **HTTP status** confirms the request was handled normally.
2. The **`responseCode` and `message` in the body** confirm the actual business outcome.

Each affected test has a comment recording the discrepancy.

---

## Installation

**Prerequisites:** [Node.js](https://nodejs.org/) 18 or later and npm.

```bash
# 1. Clone the repository
git clone https://github.com/rheathadhani/playwright-ecommerce-api.git
cd playwright-ecommerce-api

# 2. Install dependencies
npm install

# 3. Create your environment file
cp .env.example .env
```

On Windows Command Prompt, use `copy .env.example .env` instead of `cp`.

The `.env` file only needs:

```
BASE_URL=https://automationexercise.com
```

No browser download is required, because API tests use Playwright's `APIRequestContext` and never open a browser.

---

## Running the Tests

| Command | What it runs |
|---|---|
| `npm test` | All tests |
| `npm run test:products` | Product and search tests |
| `npm run test:brands` | Brand tests |
| `npm run test:auth` | Authentication tests |
| `npm run test:accounts` | Account tests |
| `npm run test:smoke` | Only tests tagged `@smoke` |
| `npm run test:regression` | Only tests tagged `@regression` |
| `npm run report` | Opens the HTML report |

Run a single spec file:

```bash
npx playwright test tests/authentication/verify-login.spec.js
```

Run a single test by name:

```bash
npx playwright test -g "API 7"
```

---

## Reports

After a run, Playwright writes:

- **HTML report:** `playwright-report/`, opened with `npm run report`
- **JSON report:** `test-results/results.json`
- **Failure artifacts:** traces and screenshots in `test-results/` (retained on failure)

<!-- Add a screenshot of your HTML report here after your first successful run:
![Sample HTML report](docs/sample-report.png)
-->
