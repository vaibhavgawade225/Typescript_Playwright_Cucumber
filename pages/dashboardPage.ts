/**
 * Dashboard Page Object
 * Contains locators and methods for dashboard page interactions
 */

import { Page } from '@playwright/test';
import { BasePage } from './basePage';
import { Logger } from '../utils/logger';

export class DashboardPage extends BasePage {
  private readonly pageName = 'DashboardPage';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Get dashboard title locator
   */
  private getDashboardTitle() {
    return this.getLocator(this.pageName, 'dashboardTitle');
  }

  /**
   * Get user welcome message locator
   */
  private getUserWelcomeMessage() {
    return this.getLocator(this.pageName, 'userWelcomeMessage');
  }

  /**
   * Get sidebar menu locator
   */
  private getSidebarMenu() {
    return this.getLocator(this.pageName, 'sidebarMenu');
  }

  /**
   * Get logout button locator
   */
  private getLogoutButton() {
    return this.getLocator(this.pageName, 'logoutButton');
  }

  /**
   * Verify dashboard is displayed
   */
  async verifyDashboardDisplayed(): Promise<void> {
    try {
      await this.verifyElementVisible(this.getDashboardTitle());
      Logger.info('Dashboard is displayed');
    } catch (error) {
      Logger.error('Dashboard is not displayed', error as Error);
      throw error;
    }
  }

  /**
   * Verify user is logged in
   */
  async verifyUserLoggedIn(username: string): Promise<void> {
    try {
      await this.verifyElementContainsText(this.getUserWelcomeMessage(), username);
      Logger.info(`User ${username} is logged in`);
    } catch (error) {
      Logger.error(`User ${username} is not logged in`, error as Error);
      throw error;
    }
  }

  /**
   * Navigate to Time > Timesheets (Admin view)
   */
  async navigateToTimesheets(): Promise<void> {
    try {
      // Click on Time menu
      await this.page.click("a:has-text('Time')");
      await this.page.waitForLoadState('networkidle');
      
      // Make sure we're on the Timesheets tab (admin view)
      await this.page.click("nav[aria-label='Topbar Menu'] li:first-child");
      await this.page.waitForTimeout(500);
      
      Logger.info('Navigated to Time Timesheets (admin view)');
    } catch (error) {
      Logger.error('Failed to navigate to Timesheets', error as Error);
      throw error;
    }
  }

  /**
   * Navigate to Time > Attendance section (My Timesheet)
   */
  async navigateToTimeAttendance(): Promise<void> {
    try {
      // Click on Time menu
      await this.page.click("a:has-text('Time')");
      await this.page.waitForLoadState('networkidle');
      
      // Click on Attendance tab (second item in topbar menu)
      const tabs = await this.page.locator("nav[aria-label='Topbar Menu'] li");
      await tabs.nth(1).click();
      await this.page.waitForTimeout(500);
      
      Logger.info('Navigated to Time > Attendance section');
    } catch (error) {
      Logger.error('Failed to navigate to Time Attendance', error as Error);
      throw error;
    }
  }

  /**
   * Navigate to Time > Timesheets section (Admin view with Timesheets tab)
   */
  async navigateToTimeTimesheets(): Promise<void> {
    try {
      // Click on Time menu
      await this.page.click("a:has-text('Time')");
      await this.page.waitForLoadState('networkidle');
      
      // Make sure we're on the Timesheets tab (first tab - admin view)
      const tabs = await this.page.locator("nav[aria-label='Topbar Menu'] li");
      await tabs.nth(0).click();
      await this.page.waitForTimeout(500);
      
      Logger.info('Navigated to Time > Timesheets section');
    } catch (error) {
      Logger.error('Failed to navigate to Time Timesheets', error as Error);
      throw error;
    }
  }

  /**
   * Navigate to a menu item
   */
  async navigateToMenu(menuName: string): Promise<void> {
    try {
      await this.page.click(`a:has-text('${menuName}')`);
      await this.waitForPageLoad();
      Logger.info(`Navigated to ${menuName}`);
    } catch (error) {
      Logger.error(`Failed to navigate to ${menuName}`, error as Error);
      throw error;
    }
  }

  /**
   * Perform logout
   */
  async logout(): Promise<void> {
    try {
      // Click on user profile picture to open menu
      await this.page.waitForSelector("img[alt='profile picture']", { timeout: 10000 });
      await this.page.click("img[alt='profile picture']", { timeout: 10000 });
      await this.page.waitForTimeout(500);

      // Click logout option from menu
      await this.page.waitForSelector("[role='menuitem']:has-text('Logout')", { timeout: 10000 });
      await this.page.click("[role='menuitem']:has-text('Logout')", { timeout: 10000 });
      
      // Wait for navigation to login page
      await this.page.waitForURL('**/login', { timeout: 10000 }).catch(() => {
        // If URL doesn't change, wait for login page to load
        return this.page.waitForSelector('input[name="username"]', { timeout: 10000 });
      });

      Logger.info('Successfully logged out');
    } catch (error) {
      Logger.error('Failed to logout', error as Error);
      throw error;
    }
  }

  /**
   * Navigate to My Timesheet from dashboard
   */
  async navigateToMyTimesheet(): Promise<void> {
    try {
      // Look for My Timesheet button/link on dashboard
      const myTimesheetBtn = this.page.getByRole('button', { name: /my timesheet/i });
      
      if (await myTimesheetBtn.isVisible({ timeout: 5000 }).catch(() => false)) {
        await myTimesheetBtn.click();
        await this.page.waitForSelector('h6:has-text("My Timesheet")', { timeout: 10000 }).catch(() => {});
      } else {
        throw new Error('My Timesheet button not found on dashboard');
      }
      
      await this.page.waitForTimeout(500);
      Logger.info('Navigated to My Timesheet');
    } catch (error) {
      Logger.error('Failed to navigate to My Timesheet', error as Error);
      throw error;
    }
  }

  /**
   * Verify user is logged out
   */
  async verifyUserLoggedOut(): Promise<void> {
    try {
      const url = await this.getCurrentUrl();
      if (url.includes('login')) {
        Logger.info('User successfully logged out');
      } else {
        throw new Error('User is still logged in');
      }
    } catch (error) {
      Logger.error('Failed to verify logout', error as Error);
      throw error;
    }
  }
}

export default DashboardPage;
