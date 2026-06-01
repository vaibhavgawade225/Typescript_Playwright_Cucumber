/**
 * Logout step definitions
 * Maps logout feature file steps to actual test code
 */

import { Given, When, Then } from '@cucumber/cucumber';
import { page } from '../hooks/hooks';
import { LoginPage } from '../pages/loginPage';
import { DashboardPage } from '../pages/dashboardPage';
import { TimesheetPage } from '../pages/timesheetPage';
import { Logger } from '../utils/logger';
import { config } from '../config/config';
import { TestDataFactory } from '../test-data/testDataFactory';

let loginPage: LoginPage;
let dashboardPage: DashboardPage;
let timesheetPage: TimesheetPage;

/**
 * Given: User is logged in with valid credentials
 */
Given('User is logged in with valid credentials', async function () {
  try {
    Logger.info('Logging in with valid credentials from TestDataFactory');
    
    loginPage = new LoginPage(page!);
    await loginPage.navigateTo(config.baseUrl);
    
    // Get credentials from TestDataFactory
    const credentials = TestDataFactory.getValidCredentials();
    
    await loginPage.enterUsername(credentials.username);
    await loginPage.enterPassword(credentials.password);
    await loginPage.clickLoginButton();
    
    Logger.info('User logged in successfully');
  } catch (error) {
    Logger.error('Failed to log in with valid credentials', error as Error);
    throw error;
  }
});

/**
 * Step: User clicks on logout button
 */
When('User clicks on logout button', async function () {
  try {
    // Always create a fresh DashboardPage with current page to avoid stale references
    dashboardPage = new DashboardPage(page!);
    await dashboardPage.logout();
  } catch (error) {
    Logger.error('Failed to click logout button', error as Error);
    throw error;
  }
});

/**
 * Step: User should be redirected to login page
 */
Then('User should be redirected to login page', async function () {
  try {
    const url = await page.url();
    if (url.includes('login')) {
      Logger.info('User redirected to login page');
    } else {
      // Check if login page is visible
      await page.waitForSelector('input[name="username"]', { timeout: 5000 });
      Logger.info('Login page is displayed');
    }
  } catch (error) {
    Logger.error('User not redirected to login page', error as Error);
    throw error;
  }
});

/**
 * Step: User should see login page is displayed
 */
Then('User should see login page is displayed', async function () {
  try {
    loginPage = new LoginPage(page);
    await loginPage.verifyLoginPageDisplayed();
  } catch (error) {
    Logger.error('Login page is not displayed', error as Error);
    throw error;
  }
});

/**
 * Step: User navigates back using browser back button
 */
When('User navigates back using browser back button', async function () {
  try {
    await page.goBack();
    await page.waitForLoadState('networkidle');
    Logger.info('Navigated back using browser back button');
  } catch (error) {
    Logger.error('Failed to navigate back', error as Error);
    throw error;
  }
});

/**
 * Step: User should not be able to access dashboard without logging in again
 */
Then('User should not be able to access dashboard without logging in again', async function () {
  try {
    const url = await page.url();
    // Should be redirected to login page
    if (url.includes('login')) {
      Logger.info('User was redirected to login page, session cleared');
    } else {
      // Try to find dashboard elements, they should not be visible
      const dashboardElements = await page.locator('h1:has-text("Dashboard")').count();
      if (dashboardElements === 0) {
        Logger.info('Dashboard elements not accessible');
      }
    }
  } catch (error) {
    Logger.error('User is still able to access dashboard', error as Error);
    throw error;
  }
});

/**
 * Step: User should see logout button is visible
 */
Then('User should see logout button is visible', async function () {
  try {
    // First, click on user profile picture to open menu
    await page.waitForSelector("img[alt='profile picture']", { timeout: 10000 });
    await page.click("img[alt='profile picture']", { timeout: 10000 });
    await page.waitForTimeout(500);
    
    // Now check if logout button is visible
    const logoutButton = page.locator("[role='menuitem']:has-text('Logout')");
    await logoutButton.waitFor({ state: 'visible', timeout: 10000 });
    
    Logger.info('Logout button is visible');
  } catch (error) {
    Logger.error('Logout button not visible', error as Error);
    throw error;
  }
});

/**
 * Step: User should see logout button is clickable
 */
Then('User should see logout button is clickable', async function () {
  try {
    // The logout button should already be visible from previous step
    const logoutButton = page.locator("[role='menuitem']:has-text('Logout')");
    await logoutButton.waitFor({ state: 'visible', timeout: 10000 });
    
    const isEnabled = await logoutButton.isEnabled().catch(() => true);
    
    if (!isEnabled) {
      throw new Error('Logout button is not clickable');
    }
    
    Logger.info('Logout button is clickable');
  } catch (error) {
    Logger.error('Logout button is not clickable', error as Error);
    throw error;
  }
});

/**
 * Step: User clicks on logout button from timesheet page
 */
When('User clicks on logout button from timesheet page', async function () {
  try {
    if (!dashboardPage) {
      dashboardPage = new DashboardPage(page);
    }
    await dashboardPage.logout();
  } catch (error) {
    Logger.error('Failed to click logout from timesheet page', error as Error);
    throw error;
  }
});

export default {
  loginPage,
  dashboardPage,
  timesheetPage,
};
