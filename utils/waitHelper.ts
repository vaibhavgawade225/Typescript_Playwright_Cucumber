/**
 * Wait utility for explicit waits
 * Complements Playwright's auto-wait functionality
 */

import { Page, expect } from '@playwright/test';
import { Logger } from './logger';

export class WaitHelper {
  /**
   * Wait for element to be visible
   * @param page - Playwright page object
   * @param selector - Element selector
   * @param timeout - Custom timeout in milliseconds
   */
  static async waitForElementVisible(
    page: Page,
    selector: string,
    timeout: number = 30000
  ): Promise<void> {
    try {
      await page.locator(selector).waitFor({ state: 'visible', timeout });
      Logger.debug(`Element visible: ${selector}`);
    } catch (error) {
      Logger.error(`Element not visible within ${timeout}ms: ${selector}`, error as Error);
      throw error;
    }
  }

  /**
   * Wait for element to be hidden
   * @param page - Playwright page object
   * @param selector - Element selector
   * @param timeout - Custom timeout in milliseconds
   */
  static async waitForElementHidden(
    page: Page,
    selector: string,
    timeout: number = 30000
  ): Promise<void> {
    try {
      await page.locator(selector).waitFor({ state: 'hidden', timeout });
      Logger.debug(`Element hidden: ${selector}`);
    } catch (error) {
      Logger.error(`Element not hidden within ${timeout}ms: ${selector}`, error as Error);
      throw error;
    }
  }

  /**
   * Wait for element to be enabled
   * @param page - Playwright page object
   * @param selector - Element selector
   * @param timeout - Custom timeout in milliseconds
   */
  static async waitForElementEnabled(
    page: Page,
    selector: string,
    timeout: number = 30000
  ): Promise<void> {
    try {
      await page.locator(selector).waitFor({ state: 'visible', timeout });
      await expect(page.locator(selector)).toBeEnabled({ timeout });
      Logger.debug(`Element enabled: ${selector}`);
    } catch (error) {
      Logger.error(`Element not enabled within ${timeout}ms: ${selector}`, error as Error);
      throw error;
    }
  }

  /**
   * Wait for text to appear on page
   * @param page - Playwright page object
   * @param text - Text to wait for
   * @param timeout - Custom timeout in milliseconds
   */
  static async waitForText(
    page: Page,
    text: string,
    timeout: number = 30000
  ): Promise<void> {
    try {
      await page.waitForFunction(
        (searchText) => document.body.innerText.includes(searchText),
        text,
        { timeout }
      );
      Logger.debug(`Text found on page: ${text}`);
    } catch (error) {
      Logger.error(`Text not found within ${timeout}ms: ${text}`, error as Error);
      throw error;
    }
  }

  /**
   * Wait for URL to change
   * @param page - Playwright page object
   * @param timeout - Custom timeout in milliseconds
   */
  static async waitForUrlChange(page: Page, timeout: number = 30000): Promise<void> {
    try {
      const currentUrl = page.url();
      await page.waitForURL((url) => url.toString() !== currentUrl, { timeout });
      Logger.debug(`URL changed from ${currentUrl} to ${page.url()}`);
    } catch (error) {
      Logger.error('URL did not change within timeout', error as Error);
      throw error;
    }
  }

  /**
   * Wait for navigation to complete
   * @param page - Playwright page object
   * @param timeout - Custom timeout in milliseconds
   */
  static async waitForNavigation(page: Page, timeout: number = 30000): Promise<void> {
    try {
      await page.waitForLoadState('networkidle', { timeout });
      Logger.debug('Page navigation completed');
    } catch (error) {
      Logger.error('Page navigation did not complete within timeout', error as Error);
      throw error;
    }
  }

  /**
   * Wait for page to load completely
   * @param page - Playwright page object
   * @param timeout - Custom timeout in milliseconds
   */
  static async waitForPageLoad(page: Page, timeout: number = 30000): Promise<void> {
    try {
      await page.waitForLoadState('domcontentloaded', { timeout });
      Logger.debug('Page loaded completely');
    } catch (error) {
      Logger.error('Page did not load completely within timeout', error as Error);
      throw error;
    }
  }
}

export default WaitHelper;
