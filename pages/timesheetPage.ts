/**
 * Timesheet Page Object
 * Handles timesheet list page interactions
 */

import { Page } from '@playwright/test';
import { Logger } from '../utils/logger';

export class TimesheetPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Verify Timesheet page is displayed
   */
  async verifyTimesheetPageDisplayed(): Promise<void> {
    try {
      const url = this.page.url();
      if (url.includes('timesheet')) {
        Logger.info('Timesheet page is displayed');
      } else {
        throw new Error('Timesheet page not displayed');
      }
    } catch (error) {
      Logger.error('Failed to verify timesheet page', error as Error);
      throw error;
    }
  }
}
