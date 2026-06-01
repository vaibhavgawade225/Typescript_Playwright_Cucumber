# 🚀 Quick Start Guide - OrangeHRM Automation Framework

## Prerequisites
- Node.js v16+ installed
- npm installed
- Internet connection (for downloading Playwright browsers)

## Initial Setup (One-time)

```bash
# 1. Navigate to project directory
cd d:\New Freamwork

# 2. Install dependencies
npm install

# 3. Install Playwright browsers
npx playwright install

# 4. Verify setup
node verify-project.js

# 5. Compile TypeScript
npm run compile
```

## Running Tests

### Run All Tests
```bash
npm test
```

### Run Specific Test Suites
```bash
# Smoke tests only
npm run test:smoke

# Regression tests only
npm run test:regression

# Negative tests only
npm run test:negative
```

### Run Specific Feature File
```bash
npx cucumber-js features/login.feature
```

### Run Tests in Headed Mode (See Browser)
Edit `config/config.ts`:
```typescript
browser: { type: 'chromium', headless: false }
```

Then run: `npm test`

## Generating Reports

After running tests:
```bash
npm run report
```

This generates `reports/cucumber-report.html` - open it in your browser to see:
- ✅ Passed scenarios
- ❌ Failed scenarios  
- 📊 Test statistics
- 🖼️ Screenshots on failure
- ⏱️ Execution time

## Project Structure Quick Reference

```
d:\New Freamwork\
├── features/              # Gherkin feature files
├── step-definitions/      # Step implementations
├── pages/                 # Page Object Models
├── hooks/                 # Setup/Teardown hooks
├── utils/                 # Helper utilities
├── config/                # Configuration
├── locators/              # UI element locators (JSON)
├── test-data/             # Test data (JSON)
├── reports/               # Test execution reports
├── screenshots/           # Screenshots on failure
├── logs/                  # Application logs
└── dist/                  # Compiled JavaScript
```

## Configuration Files

### locators/locators.json
- Centralized UI element selectors
- Organized by page name
- Easy to maintain and update

### test-data/timesheetData.json
- Login credentials
- Timesheet entries
- Project and activity names
- Expected values for validation

### config/config.ts
- Browser type and headless mode
- Timeouts and retry settings
- Report and screenshot configuration

## Common Commands

```bash
npm test                  # Run all tests
npm run test:smoke        # Run @smoke tests
npm run test:regression   # Run @regression tests
npm run compile           # Compile TypeScript
npm run lint              # Check code quality
npm run format            # Format code
npm run report            # Generate HTML report
node verify-project.js    # Verify project setup
```

## Key Features

✅ **BDD with Cucumber** - Write tests in plain English  
✅ **Page Object Model** - Maintainable and scalable  
✅ **TypeScript** - Type-safe code  
✅ **Playwright** - Modern, reliable browser automation  
✅ **Comprehensive Logging** - Winston-based logging  
✅ **Screenshot on Failure** - Debug test failures easily  
✅ **HTML Reports** - Beautiful test execution reports  
✅ **JSON Locators** - Centralized element selectors  
✅ **Test Data Management** - Separate data files  
✅ **Tag-Based Execution** - Run specific test suites  

## Test Execution Flow

1. **Before Hook** executes:
   - Launches browser
   - Creates new page context  
   - Navigates to base URL

2. **Scenario steps** execute:
   - Each step performs a specific action
   - Logs are recorded
   - Screenshots captured on failure

3. **After Hook** executes:
   - Takes screenshot on failure
   - Closes page
   - Closes browser context
   - Performs cleanup

## Troubleshooting

### Tests fail with "Timeout waiting for element"
1. Check locator in `locators/locators.json`
2. Verify element is present on the page
3. Increase timeout in `config/config.ts`

### Import errors when running tests
```bash
npm run compile
```

### Browsers not installed
```bash
npx playwright install
```

### Port or connection errors
- Check internet connection
- Verify AUT (Application Under Test) is accessible
- Check BASE_URL in `.env` file

## Example Test Run

```bash
$ npm test

> orangehrm-automation-framework@1.0.0 test
> cucumber-js

Progress bar: |||||||||||||||||||||||||||||||...
108 passed
15 minutes

✅ All tests completed successfully!
```

## Support & Documentation

- Full documentation: See [README.md](./README.md)
- Cucumber docs: https://cucumber.io
- Playwright docs: https://playwright.dev
- OrangeHRM app: https://opensource-demo.orangehrmlive.com/

---

**Happy Testing! 🎉**
