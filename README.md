# 🚀 OrangeHRM Automation Framework

A complete, production-ready end-to-end automation framework for OrangeHRM using **Playwright + Cucumber + BDD + TypeScript**.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Framework Architecture](#framework-architecture)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Project Structure](#project-structure)
- [Configuration](#configuration)
- [Running Tests](#running-tests)
- [Feature Files](#feature-files)
- [Page Object Model](#page-object-model)
- [Step Definitions](#step-definitions)
- [Utilities](#utilities)
- [Logging](#logging)
- [Reports](#reports)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)

---

## 🎯 Overview

This framework automates the **Time Management Workflow** in OrangeHRM with the following capabilities:

✅ **BDD (Behavior Driven Development)** using Gherkin syntax
✅ **Page Object Model (POM)** for maintainability
✅ **Playwright** for reliable automation
✅ **Cucumber** for scenario-driven testing
✅ **TypeScript** for type safety
✅ **Comprehensive logging** using Winston
✅ **Screenshot on failure** capability
✅ **Tag-based execution** (@smoke, @regression, @negative)
✅ **HTML reporting** with detailed execution results
✅ **JSON locator management** for easy maintenance
✅ **Data-driven testing** with test data JSON files

---

## 🏗️ Framework Architecture

```
┌─────────────────────────────────────────────────────────┐
│              Feature Files (Gherkin)                     │
│         (Login, Timesheet, Logout, etc.)                │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│           Step Definitions (TypeScript)                  │
│    (Maps feature steps to test code)                    │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│         Page Object Model (POM Classes)                  │
│  (LoginPage, DashboardPage, TimesheetPage, etc.)        │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────┐
│        Playwright + Locators (JSON)                      │
│         (Browser automation engine)                      │
└─────────────────────────────────────────────────────────┘
```

---

## 📦 Prerequisites

Ensure you have the following installed:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Git** (for version control)
- **Visual Studio Code** (recommended IDE)

### Verify Installation

```bash
node --version    # Should be v16 or higher
npm --version     # Should be v8 or higher
```

---

## 🔧 Installation & Setup

### Step 1: Clone or Copy the Project

```bash
cd d:\New Freamwork
```

### Step 2: Install Dependencies

```bash
npm install
```

This will install all required packages:
- `@playwright/test` - Browser automation
- `@cucumber/cucumber` - BDD framework
- `typescript` - Type safety
- `ts-node` - TypeScript runtime
- `winston` - Logging library
- And other dependencies

### Step 3: Install Playwright Browsers

```bash
npx playwright install
```

This downloads the browser binaries for Chromium, Firefox, and WebKit.

### Step 4: Configure Environment Variables

Copy the example environment file and update it:

```bash
copy .env.example .env
```

Edit `.env` file:
```properties
BASE_URL=https://opensource-demo.orangehrmlive.com/
BROWSER=chromium
HEADLESS=true
TIMEOUT=30000
```

---

## 📁 Project Structure

```
project/
├── features/                      # Cucumber feature files (Gherkin)
│   ├── login.feature             # Login scenarios
│   ├── timesheet.feature         # Timesheet management scenarios
│   └── logout.feature            # Logout scenarios
│
├── step-definitions/              # Cucumber step implementations
│   ├── loginSteps.ts            # Login step definitions
│   ├── timesheetSteps.ts        # Timesheet step definitions
│   └── logoutSteps.ts           # Logout step definitions
│
├── pages/                        # Page Object Model classes
│   ├── basePage.ts              # Base class with common methods
│   ├── loginPage.ts             # Login page object
│   ├── dashboardPage.ts         # Dashboard page object
│   ├── timesheetPage.ts         # Timesheet list page object
│   └── myTimesheetPage.ts       # Timesheet creation/edit page object
│
├── config/                       # Configuration files
│   └── config.ts                # Framework configuration
│
├── locators/                     # Locator repository
│   └── locators.json            # All page locators
│
├── test-data/                    # Test data files
│   └── timesheetData.json       # Timesheet test data
│
├── hooks/                        # Cucumber hooks
│   └── hooks.ts                 # Before/After hooks
│
├── utils/                        # Utility functions
│   ├── logger.ts                # Winston logger
│   ├── waitHelper.ts            # Wait utilities
│   └── commonUtils.ts           # Common helper functions
│
├── reports/                      # Test execution reports
│   ├── cucumber-report.html     # HTML report
│   └── cucumber-report.json     # JSON report
│
├── screenshots/                  # Screenshots on failure
│
├── logs/                         # Application logs
│
├── package.json                  # Project dependencies
├── tsconfig.json                 # TypeScript configuration
├── cucumber.js                   # Cucumber configuration
├── .env.example                  # Environment variables template
├── .eslintrc.js                  # ESLint configuration
├── .prettierrc.json              # Prettier configuration
└── README.md                     # Project documentation
```

---

## ⚙️ Configuration

### 1. TypeScript Configuration (`tsconfig.json`)

Defines compilation settings for TypeScript code.

### 2. Cucumber Configuration (`cucumber.js`)

Defines test profiles:
- **default** - Runs all tests
- **smoke** - Runs @smoke tagged tests
- **regression** - Runs @regression tagged tests
- **negative** - Runs @negative tagged tests

### 3. Framework Configuration (`config/config.ts`)

```typescript
export const config = {
  baseUrl: 'https://opensource-demo.orangehrmlive.com/',
  browser: { type: 'chromium', headless: true },
  timeout: { implicit: 30000, explicit: 30000 },
  retry: { maxRetries: 2 },
  screenshot: { onFailure: true, path: './screenshots' },
};
```

### 4. Locators (`locators/locators.json`)

All UI element locators organized by page:

```json
{
  "LoginPage": {
    "usernameInput": "input[name='username']",
    "passwordInput": "input[name='password']",
    "loginButton": "button[type='submit']"
  }
}
```

### 5. Test Data (`test-data/timesheetData.json`)

Test data for various scenarios:

```json
{
  "validLogin": {
    "username": "Admin",
    "password": "admin123"
  },
  "timesheetEntries": [
    {
      "projectName": "Quality Assurance",
      "activity": "Testing",
      "monday": 8,
      "tuesday": 8
    }
  ]
}
```

---

## 🧪 Running Tests

### Run All Tests

```bash
npm test
```

### Run Smoke Tests Only

```bash
npm run test:smoke
```

This runs all tests tagged with `@smoke`.

### Run Regression Tests

```bash
npm run test:regression
```

This runs all tests tagged with `@regression`.

### Run Negative Tests

```bash
npm run test:negative
```

This runs all tests tagged with `@negative`.

### Run Specific Feature File

```bash
npx cucumber-js features/login.feature
```

### Run Tests with Headed Mode

Modify `config/config.ts`:

```typescript
browser: { type: 'chromium', headless: false }
```

Then run tests.

### Watch Mode for Development

```bash
npm run test -- --dry-run
```

---

## 📝 Feature Files

Feature files are written in **Gherkin syntax** for readability.

### Example: Login Feature (`features/login.feature`)

```gherkin
Feature: Login functionality in OrangeHRM

  Background:
    Given User is on the OrangeHRM login page

  @smoke @regression
  Scenario: Successfully login with valid credentials
    When User enters username "Admin"
    And User enters password "admin123"
    And User clicks login button
    Then User should see the dashboard page
```

### Gherkin Keywords

- **Feature** - Describes the feature being tested
- **Background** - Steps that run before each scenario
- **Scenario** - Individual test case
- **Scenario Outline** - Template for data-driven tests
- **Given** - Precondition
- **When** - Action
- **Then** - Expected result
- **And/But** - Additional steps

### Tags

- `@smoke` - Critical tests that run in every build
- `@regression` - Comprehensive tests for full functionality
- `@negative` - Negative test cases

---

## 🏠 Page Object Model

The **Page Object Model (POM)** pattern separates test code from page elements.

### Base Page (`pages/basePage.ts`)

Contains common methods used across all pages:

```typescript
class BasePage {
  async click(selector: string): Promise<void>
  async fill(selector: string, text: string): Promise<void>
  async getText(selector: string): Promise<string>
  async verifyElementVisible(selector: string): Promise<void>
  async waitForElement(selector: string): Promise<void>
}
```

### Login Page (`pages/loginPage.ts`)

Specific to login page:

```typescript
class LoginPage extends BasePage {
  async login(username: string, password: string): Promise<void>
  async verifyLoginPageDisplayed(): Promise<void>
  async verifyLoginErrorMessage(message: string): Promise<void>
}
```

### Dashboard Page (`pages/dashboardPage.ts`)

Dashboard-specific actions:

```typescript
class DashboardPage extends BasePage {
  async verifyDashboardDisplayed(): Promise<void>
  async navigateToTimesheets(): Promise<void>
  async logout(): Promise<void>
}
```

### Timesheet Pages

- **TimesheetPage** - List and navigation
- **MyTimesheetPage** - Creation and editing

---

## 👣 Step Definitions

Step definitions connect Gherkin steps to code.

### Login Steps (`step-definitions/loginSteps.ts`)

```typescript
Given('User is on the OrangeHRM login page', async function () {
  loginPage = new LoginPage(page);
  await loginPage.verifyLoginPageDisplayed();
});

When('User enters username {string}', async function (username: string) {
  await loginPage.enterUsername(username);
});

Then('User should see the dashboard page', async function () {
  const url = await page.url();
  expect(url).toContain('dashboard');
});
```

### Timesheet Steps (`step-definitions/timesheetSteps.ts`)

```typescript
When('User selects project {string}', async function (projectName: string) {
  await myTimesheetPage.selectProject(projectName);
});

When('User enters hours for weekdays with {int} {int} {int} {int} {int}', 
  async function (mon, tue, wed, thu, fri) {
    await myTimesheetPage.enterWeekdayHours(mon, tue, wed, thu, fri);
  }
);
```

---

## 🛠️ Utilities

### Logger (`utils/logger.ts`)

Comprehensive logging using Winston:

```typescript
import { Logger } from '../utils/logger';

Logger.info('Test started');
Logger.debug('Debug information');
Logger.warn('Warning message');
Logger.error('Error occurred', error);
```

Logs are written to:
- `logs/app.log` - All logs
- `logs/error.log` - Error logs only
- Console output

### Wait Helper (`utils/waitHelper.ts`)

Explicit wait utilities:

```typescript
import { WaitHelper } from '../utils/waitHelper';

await WaitHelper.waitForElementVisible(page, selector, 30000);
await WaitHelper.waitForText(page, 'Success', 30000);
await WaitHelper.waitForPageLoad(page);
await WaitHelper.waitForNavigation(page);
```

### Common Utils (`utils/commonUtils.ts`)

Helper functions:

```typescript
import { CommonUtils } from '../utils/commonUtils';

// Get locator from JSON
const locator = CommonUtils.getLocator('LoginPage', 'usernameInput');

// Get test data from JSON
const data = CommonUtils.getTestData('validLogin');

// Take screenshot
await CommonUtils.takeScreenshot(page, 'testName');

// Generate random string
const randomId = CommonUtils.generateRandomString(10);
```

---

## 📊 Logging

### Log Levels

1. **Info** - General information
2. **Debug** - Detailed debug information
3. **Warn** - Warning messages
4. **Error** - Error messages with stack trace

### Log Files

- **logs/app.log** - Application logs (size limited to 5MB, 5 file rotation)
- **logs/error.log** - Error-only logs (size limited to 5MB, 5 file rotation)

### Console Output

Logs are also printed to console with color coding:
- 🟢 Info - Green
- 🟡 Warn - Yellow
- 🔴 Error - Red

---

## 📈 Reports

### HTML Report

After running tests, generate HTML report:

```bash
npm run report
```

Opens `reports/cucumber-report.html` in browser with:
- ✅ Passed scenarios
- ❌ Failed scenarios
- ⏭️ Skipped scenarios
- 📊 Statistics and charts
- 🖼️ Screenshots on failure
- ⏱️ Execution time

### JSON Report

Raw test execution data in `reports/cucumber-report.json` for integration with CI/CD.

### Report Profiles

Separate reports for each profile:
- `reports/cucumber-report-smoke.html` - Smoke tests
- `reports/cucumber-report-regression.html` - Regression tests
- `reports/cucumber-report-negative.html` - Negative tests

---

## ✨ Best Practices

### 1. Locator Management

✅ Store all locators in `locators/locators.json`
✅ Use stable selectors (id > name > class > xpath)
✅ Avoid hardcoding selectors in step definitions

### 2. Test Data Management

✅ Maintain test data in JSON files
✅ Separate valid and invalid test data
✅ Use data-driven tests with Scenario Outline

### 3. Page Object Model

✅ Create a page class for each page
✅ Maintain element locators in page classes
✅ Use meaningful method names
✅ Keep POM classes independent

### 4. Step Definitions

✅ Map Gherkin steps to functionality
✅ Keep steps simple and focused
✅ Avoid duplicating page object methods
✅ Use consistent naming conventions

### 5. Logging

✅ Log important actions
✅ Log before and after assertions
✅ Include relevant context in logs
✅ Use appropriate log levels

### 6. Wait Handling

✅ Use Playwright auto-wait
✅ Use explicit waits from WaitHelper
❌ Avoid Thread.sleep() or hardcoded delays

### 7. Error Handling

✅ Use try-catch for exception handling
✅ Take screenshots on failure
✅ Log detailed error messages
✅ Ensure cleanup in After hooks

### 8. Code Quality

✅ Follow TypeScript strict mode
✅ Use ESLint for code validation
✅ Format code with Prettier
✅ Use meaningful variable names

---

## 🔍 Troubleshooting

### Issue: Tests fail with "Timeout waiting for element"

**Solution:**
1. Check if locator is correct in `locators.json`
2. Increase timeout in `config/config.ts`
3. Verify element visibility on page
4. Check if element is in an iframe

### Issue: "Cannot find module" errors

**Solution:**
1. Run `npm install` to install dependencies
2. Run `npx playwright install` for browsers
3. Check import paths are correct
4. Ensure TypeScript is compiled: `npm run compile`

### Issue: Tests run but Cucumber doesn't execute

**Solution:**
1. Check `cucumber.js` configuration
2. Ensure feature files are in `features/` directory
3. Ensure step definitions are compiled to `dist/`
4. Run `npm run compile` first

### Issue: Screenshots not being captured

**Solution:**
1. Check `config/config.ts` has `screenshot: { onFailure: true }`
2. Verify `screenshots/` directory exists
3. Check file permissions on screenshots folder

### Issue: Logs not appearing

**Solution:**
1. Verify `logs/` directory exists
2. Check file permissions
3. Look in both `logs/app.log` and console

---

## 🚀 CI/CD Integration

### GitHub Actions Example

Create `.github/workflows/test.yml`:

```yaml
name: Automation Tests

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: 18
      - run: npm install
      - run: npx playwright install
      - run: npm test
      - uses: actions/upload-artifact@v2
        if: always()
        with:
          name: reports
          path: reports/
```

---

## 📚 Additional Resources

- [Playwright Documentation](https://playwright.dev)
- [Cucumber.js Documentation](https://github.com/cucumber/cucumber-js)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [OrangeHRM Application](https://opensource-demo.orangehrmlive.com/)

---

## 🤝 Contributing

1. Create feature branch from `main`
2. Follow coding standards (ESLint + Prettier)
3. Add tests for new features
4. Submit pull request with description

---

## 📄 License

This project is licensed under the MIT License.

---

## 👥 Contact & Support

For questions, suggestions, or issues, please reach out to the QA team.

---

**Happy Testing! 🎉**
