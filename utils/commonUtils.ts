/**
 * Common test utilities and helper functions
 */

import { Page } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';
import { Logger } from './logger';
import { config } from '../config/config';

export class CommonUtils {
  /**
   * Take screenshot on failure
   * @param page - Playwright page object
   * @param testName - Name of the test
   */
  static async takeScreenshot(page: Page, testName: string): Promise<void> {
    try {
      const screenshotsDir = path.join(process.cwd(), config.screenshot.path);

      // Create screenshots directory if it doesn't exist
      if (!fs.existsSync(screenshotsDir)) {
        fs.mkdirSync(screenshotsDir, { recursive: true });
      }

      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const fileName = `${testName}_${timestamp}.png`;
      const filePath = path.join(screenshotsDir, fileName);

      await page.screenshot({ path: filePath });
      Logger.info(`Screenshot captured: ${filePath}`);
    } catch (error) {
      Logger.error('Failed to capture screenshot', error as Error);
    }
  }

  /**
   * Get locator from JSON file
   * @param pageName - Name of the page
   * @param elementName - Name of the element
   */
  static getLocator(pageName: string, elementName: string): string {
    try {
      const locatorPath = path.join(process.cwd(), 'locators', 'locators.json');
      const locators = JSON.parse(fs.readFileSync(locatorPath, 'utf-8'));

      if (locators[pageName] && locators[pageName][elementName]) {
        return locators[pageName][elementName];
      }

      throw new Error(`Locator not found: ${pageName}.${elementName}`);
    } catch (error) {
      Logger.error(`Failed to get locator: ${pageName}.${elementName}`, error as Error);
      throw error;
    }
  }

  /**
   * Get test data from JSON file
   * @param dataKey - Key of the test data
   */
  static getTestData(dataKey: string): any {
    try {
      const dataPath = path.join(process.cwd(), 'test-data', 'timesheetData.json');
      const testData = JSON.parse(fs.readFileSync(dataPath, 'utf-8'));

      if (testData[dataKey]) {
        return testData[dataKey];
      }

      throw new Error(`Test data not found: ${dataKey}`);
    } catch (error) {
      Logger.error(`Failed to get test data: ${dataKey}`, error as Error);
      throw error;
    }
  }

  /**
   * Wait for a specific time (use sparingly - prefer explicit waits)
   * @param milliseconds - Time to wait in milliseconds
   */
  static async delay(milliseconds: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, milliseconds));
  }

  /**
   * Generate unique timestamp
   */
  static getTimestamp(): string {
    return new Date().toISOString();
  }

  /**
   * Generate random string
   * @param length - Length of the string
   */
  static generateRandomString(length: number = 10): string {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += characters.charAt(Math.floor(Math.random() * characters.length));
    }
    return result;
  }
}

export default CommonUtils;
