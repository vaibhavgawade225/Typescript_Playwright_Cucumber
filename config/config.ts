/**
 * Configuration file for the automation framework
 * Contains all environment and test configuration
 */

export const config = {
  // Application URL
  baseUrl: 'https://opensource-demo.orangehrmlive.com/',

  // Browser configuration
  browser: {
    type: 'chromium' as 'chromium' | 'firefox' | 'webkit',
    headless: false,
    slowMo: 0,
  },

  // Timeouts (in milliseconds)
  timeout: {
    implicit: 30000,
    explicit: 30000,
    page: 30000,
  },

  // Retry configuration
  retry: {
    maxRetries: 2,
  },

  // Screenshot configuration
  screenshot: {
    onFailure: true,
    path: './temp/screenshots',
  },

  // Report configuration
  report: {
    path: './temp/reports',
    format: 'json',
  },

  // Parallel execution
  parallel: {
    workers: 1,
  },

  // Tags for test execution
  tags: {
    smoke: '@smoke',
    regression: '@regression',
    negative: '@negative',
  },
};

export default config;
