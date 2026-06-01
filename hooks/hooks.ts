/**
 * Cucumber Hooks for setup and teardown
 * Handles browser initialization and cleanup
 */

import { Before, After, BeforeStep, AfterStep, ITestCaseHookParameter, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, firefox, webkit, Browser, BrowserContext, Page } from '@playwright/test';
import { config } from '../config/config';
import { Logger } from '../utils/logger';
import { CommonUtils } from '../utils/commonUtils';

// Set default timeout to 60 seconds
setDefaultTimeout(60000);

// Global variables to store browser and page instances
export let browser: Browser | undefined;
export let browserContext: BrowserContext | undefined;
export let page: Page | undefined;

/**
 * Before Hook - Executed before each scenario
 * Initializes browser and navigates to the base URL
 */
Before(async function (scenario: ITestCaseHookParameter) {
  try {
    Logger.info(`========== Starting Scenario: ${scenario.pickle.name} ==========`);

    // Launch browser based on configuration
    const browserType = config.browser.type as 'chromium' | 'firefox' | 'webkit';
    
    switch (browserType) {
      case 'firefox':
        browser = await firefox.launch({ headless: config.browser.headless });
        break;
      case 'webkit':
        browser = await webkit.launch({ headless: config.browser.headless });
        break;
      case 'chromium':
      default:
        browser = await chromium.launch({ headless: config.browser.headless });
        break;
    }

    Logger.info(`Browser launched: ${config.browser.type}`);

    // Create browser context
    browserContext = await browser.newContext({
      viewport: { width: 1920, height: 1080 },
      ignoreHTTPSErrors: true,
    });

    Logger.info('Browser context created');

    // Create page
    page = await browserContext.newPage();

    // Set default timeout
    page.setDefaultTimeout(config.timeout.implicit);
    page.setDefaultNavigationTimeout(config.timeout.page);

    Logger.info('Page created with default timeouts set');

    // Navigate to base URL
    await page.goto(config.baseUrl, { waitUntil: 'domcontentloaded', timeout: config.timeout.page });
    Logger.info(`Navigated to: ${config.baseUrl}`);

    // Store page and browser in scenario for use in step definitions
    this.page = page;
    this.browser = browser;
    this.browserContext = browserContext;
  } catch (error) {
    Logger.error('Failed to initialize browser in Before hook', error as Error);
    throw error;
  }
});

/**
 * After Hook - Executed after each scenario
 * Closes browser and performs cleanup
 */
After(async function (scenario: ITestCaseHookParameter) {
  try {
    // Take screenshot on failure
    if (scenario.result?.status === 'FAILED' && page) {
      Logger.error(`Scenario failed: ${scenario.pickle.name}`);
      await CommonUtils.takeScreenshot(page, scenario.pickle.name);
    }

    // Close page
    if (page) {
      await page.close();
      Logger.info('Page closed');
    }

    // Close browser context
    if (browserContext) {
      await browserContext.close();
      Logger.info('Browser context closed');
    }

    // Close browser
    if (browser) {
      await browser.close();
      Logger.info('Browser closed');
    }

    Logger.info(
      `========== Scenario ${scenario.result?.status}: ${scenario.pickle.name} ==========\n`
    );
  } catch (error) {
    Logger.error('Error in After hook during cleanup', error as Error);
  }
});

/**
 * BeforeStep Hook - Executed before each step
 */
BeforeStep(function (step: ITestCaseHookParameter) {
  Logger.debug(`Executing step: ${step.pickle.steps[0].text}`);
});

/**
 * AfterStep Hook - Executed after each step
 */
AfterStep(async function (step: ITestCaseHookParameter) {
  if (step.result?.status === 'FAILED' && page) {
    Logger.error(`Step failed: ${step.pickle.steps[0].text}`);
    await CommonUtils.takeScreenshot(page, `step_failure_${Date.now()}`);
  }
});

export default { browser, page, browserContext };
