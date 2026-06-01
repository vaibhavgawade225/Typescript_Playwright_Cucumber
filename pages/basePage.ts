/**
 * Base Page Object
 * Contains common methods and properties for all page objects
 */

import { Page, expect } from '@playwright/test';
import { Logger } from '../utils/logger';
import { WaitHelper } from '../utils/waitHelper';
import { CommonUtils } from '../utils/commonUtils';

export class BasePage {
  protected page: Page;
  protected baseUrl: string;

  constructor(page: Page, baseUrl: string = '') {
    this.page = page;
    this.baseUrl = baseUrl;
  }

  /**
   * Navigate to the page
   */
  async navigateTo(url: string): Promise<void> {
    try {
      await this.page.goto(url, { waitUntil: 'domcontentloaded' });
      Logger.info(`Navigated to URL: ${url}`);
    } catch (error) {
      Logger.error(`Failed to navigate to ${url}`, error as Error);
      throw error;
    }
  }

  /**
   * Get locator from JSON file and interact with it
   */
  protected getLocator(pageName: string, elementName: string): string {
    const locator = CommonUtils.getLocator(pageName, elementName);
    return locator;
  }

  /**
   * Click on element
   */
  async click(selector: string, timeout: number = 30000): Promise<void> {
    try {
      await this.page.locator(selector).click({ timeout });
      Logger.debug(`Clicked on: ${selector}`);
    } catch (error) {
      Logger.error(`Failed to click on ${selector}`, error as Error);
      throw error;
    }
  }

  /**
   * Fill text in input field
   */
  async fill(selector: string, text: string, timeout: number = 30000): Promise<void> {
    try {
      await this.page.locator(selector).fill(text, { timeout });
      Logger.debug(`Filled text in ${selector}: ${text}`);
    } catch (error) {
      Logger.error(`Failed to fill text in ${selector}`, error as Error);
      throw error;
    }
  }

  /**
   * Get text from an element
   */
  async getText(selector: string, timeout: number = 30000): Promise<string> {
    try {
      const text = await this.page.locator(selector).textContent({ timeout });
      Logger.debug(`Got text from ${selector}: ${text}`);
      return text || '';
    } catch (error) {
      Logger.error(`Failed to get text from ${selector}`, error as Error);
      throw error;
    }
  }

  /**
   * Clear input field
   */
  async clear(selector: string, timeout: number = 30000): Promise<void> {
    try {
      await this.page.locator(selector).clear({ timeout });
      Logger.debug(`Cleared: ${selector}`);
    } catch (error) {
      Logger.error(`Failed to clear ${selector}`, error as Error);
      throw error;
    }
  }

  /**
   * Wait for element to be visible
   */
  async waitForElement(selector: string, timeout: number = 30000): Promise<void> {
    try {
      await WaitHelper.waitForElementVisible(this.page, selector, timeout);
    } catch (error) {
      Logger.error(`Element not visible: ${selector}`, error as Error);
      throw error;
    }
  }

  /**
   * Verify element is visible
   */
  async verifyElementVisible(selector: string): Promise<void> {
    try {
      await expect(this.page.locator(selector)).toBeVisible();
      Logger.info(`Element is visible: ${selector}`);
    } catch (error) {
      Logger.error(`Element is not visible: ${selector}`, error as Error);
      throw error;
    }
  }

  /**
   * Verify element contains text
   */
  async verifyElementContainsText(selector: string, text: string): Promise<void> {
    try {
      await expect(this.page.locator(selector)).toContainText(text);
      Logger.info(`Element contains text "${text}": ${selector}`);
    } catch (error) {
      Logger.error(`Element does not contain text "${text}": ${selector}`, error as Error);
      throw error;
    }
  }

  /**
   * Get page title
   */
  async getPageTitle(): Promise<string> {
    try {
      const title = await this.page.title();
      Logger.debug(`Page title: ${title}`);
      return title;
    } catch (error) {
      Logger.error('Failed to get page title', error as Error);
      throw error;
    }
  }

  /**
   * Get current URL
   */
  async getCurrentUrl(): Promise<string> {
    try {
      const url = this.page.url();
      Logger.debug(`Current URL: ${url}`);
      return url;
    } catch (error) {
      Logger.error('Failed to get current URL', error as Error);
      throw error;
    }
  }

  /**
   * Wait for page load
   */
  async waitForPageLoad(): Promise<void> {
    try {
      await WaitHelper.waitForPageLoad(this.page);
    } catch (error) {
      Logger.error('Page did not load completely', error as Error);
      throw error;
    }
  }

  /**
   * Switch to iframe
   */
  async switchToIframe(frameSelector: string) {
    try {
      const frame = this.page.frameLocator(frameSelector);
      Logger.debug(`Switched to iframe: ${frameSelector}`);
      return frame;
    } catch (error) {
      Logger.error(`Failed to switch to iframe: ${frameSelector}`, error as Error);
      throw error;
    }
  }

  /**
   * Accept alert
   */
  async acceptAlert(): Promise<void> {
    try {
      this.page.on('dialog', async (dialog) => {
        await dialog.accept();
        Logger.info('Alert accepted');
      });
    } catch (error) {
      Logger.error('Failed to accept alert', error as Error);
      throw error;
    }
  }

  /**
   * Dismiss alert
   */
  async dismissAlert(): Promise<void> {
    try {
      this.page.on('dialog', async (dialog) => {
        await dialog.dismiss();
        Logger.info('Alert dismissed');
      });
    } catch (error) {
      Logger.error('Failed to dismiss alert', error as Error);
      throw error;
    }
  }
}

export default BasePage;
