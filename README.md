# Balsam Hill Playwright Test Automation Framework assessment

**Playwright (JavaScript)** test automation framework implementing **Page Object Model (POM)**, **cross-browser testing support**, and **data-driven testing**.

## Features
- Playwright JavaScript + Mocha-style test format via Playwright Test Runner
- Page Object Model (POM)
- Cross-browser testing (Chromium, Firefox, WebKit)
- Data-driven testing (via `testData.json`)
- .env configuration
- Logging and Wait helper utilities
- HTML reporting via built-in test reporter

## Folder Structure

```
balsamhill-playwright-framework/
├── pages/              # Page Object classes
├── tests/              # Test cases
├── utils/              # Helpers, configs, waits
├── data/               # Test data
├── reports/            # HTML reports
├── .env                # Environment configuration
├── playwright.config.js
├── package.json
├── README.md
```

## Setup Instructions

1. **Clone repository**
   ```bash
   git clone <your-repo-url>
   cd balsamhill-playwright-framework
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run tests**
   ```bash
   npx playwright test
   npx playwright test --ui
   ```

4. **View HTML report**
   ```bash
   npx playwright show-report
   ```

## Environment Variables
Located in `.env` file:
```
BASE_URL=https://www.balsamhill.com/
HEADLESS=true
TIMEOUT=30000
```

## Explanation of Key Files

| File | Description |
|------|--------------|
| `pages/` | Contains Page Object Model classes encapsulating locators and actions. |
| `tests/balsamhill.spec.js` | Main test that reads data from JSON and runs validations. |
| `utils/config.js` | Centralized environment and timeout configuration. |
| `utils/helpers.js` | Common helper utilities for waits and element actions. |
| `utils/loggers.js` | Common logger  utilities for console logs |
| `playwright.config.js` | Global Playwright setup including cross-browser configuration. |
| `.env` | Environment-specific configuration. |
| `testData.json` | External test data source enabling data-driven execution. |

##  Notes

- **Cross-browser ready** via Playwright’s built-in multi-project setup.  
- **Data-driven** via dynamic loop reading `testData.json`.  
- **POM pattern** ensures maintainability and separation of concerns.  
- **HTML reports** provide full visual trace of executions.  

---
**Author:** Kurt Steven Laxamana  
**Version:** 1.0.0
