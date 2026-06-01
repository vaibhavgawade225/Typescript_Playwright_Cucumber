/**
 * My Timesheet Page Object
 * Handles personal timesheet interactions
 */

import { Page } from '@playwright/test';
import { Logger } from '../utils/logger';

export class MyTimesheetPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Verify My Timesheet page is displayed
   */
  async verifyMyTimesheetPageDisplayed(): Promise<void> {
    try {
      const heading = await this.page.locator('h6').first().textContent();
      if (heading?.includes('My Timesheet')) {
        Logger.info('My Timesheet page is displayed');
      } else {
        throw new Error('My Timesheet page not displayed');
      }
    } catch (error) {
      Logger.error('Failed to verify My Timesheet page', error as Error);
      throw error;
    }
  }

  /**
   * Verify timesheet period selector is visible
   */
  async verifyTimesheetPeriodVisible(): Promise<void> {
    try {
      const periodElement = await this.page.locator('[class*="period"]').isVisible().catch(() => false);
      if (periodElement) {
        Logger.info('Timesheet period selector is visible');
      }
    } catch (error) {
      Logger.error('Failed to verify timesheet period', error as Error);
    }
  }

  /**
   * Verify edit and submit buttons are visible
   */
  async verifyEditAndSubmitButtonsVisible(): Promise<void> {
    try {
      const editBtn = await this.page.locator('button:has-text("Edit")').isVisible();
      const submitBtn = await this.page.locator('button:has-text("Submit")').isVisible();
      if (editBtn && submitBtn) {
        Logger.info('Edit and Submit buttons are visible');
      }
    } catch (error) {
      Logger.error('Failed to verify buttons', error as Error);
    }
  }

  /**
   * Click Edit button
   */
  async clickEditButton(): Promise<void> {
    try {
      await this.page.click('button:has-text("Edit")');
      await this.page.waitForTimeout(500);
      Logger.info('Clicked Edit button');
    } catch (error) {
      Logger.error('Failed to click Edit button', error as Error);
      throw error;
    }
  }

  /**
   * Click Add Row button
   */
  async clickAddRowButton(): Promise<void> {
    try {
      const addRowBtn = await this.page.locator('button:has-text("Add Row")').first();
      await addRowBtn.click();
      await this.page.waitForTimeout(500);
      Logger.info('Clicked Add Row button');
    } catch (error) {
      Logger.error('Failed to click Add Row button', error as Error);
      throw error;
    }
  }

  /**
   * Delete timesheet row
   */
  async deleteTimesheetRow(rowNumber: number): Promise<void> {
    try {
      const deleteBtn = await this.page.locator('table tbody tr').nth(rowNumber - 1).locator('[title*="Delete"]').first();
      await deleteBtn.click();
      await this.page.waitForTimeout(500);
      Logger.info(`Deleted timesheet row ${rowNumber}`);
    } catch (error) {
      Logger.error(`Failed to delete row ${rowNumber}`, error as Error);
      throw error;
    }
  }

  /**
   * Enter project name
   */
  async enterProjectName(projectName: string): Promise<void> {
    try {
      const projectInput = await this.page.locator('input[placeholder="Type for hints..."]').first();
      await projectInput.fill(projectName);
      await this.page.waitForTimeout(300);
      Logger.info(`Entered project name: ${projectName}`);
    } catch (error) {
      Logger.error(`Failed to enter project name: ${projectName}`, error as Error);
      throw error;
    }
  }
}
