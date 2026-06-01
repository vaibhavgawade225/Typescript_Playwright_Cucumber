/**
 * Assertion utilities for common validations
 * Built on top of Playwright expect
 */

import { Page, expect } from '@playwright/test';
import { Logger } from './logger';

export class AssertionHelper {
  /**
   * Verify text is present on page
   */
  static async verifyTextPresent(page: Page, text: string): Promise<void> {
    try {
      await expect(page).toHaveTitle(/.*test.*/i);
      const pageText = await page.textContent('body');
      if (pageText && pageText.includes(text)) {
        Logger.info(`Text verified: "${text}"`);
      } else {
        throw new Error(`Text not found: "${text}"`);
      }
    } catch (error) {
      Logger.error(`Text verification failed: "${text}"`, error as Error);
      throw error;
    }
  }

  /**
   * Verify URL contains expected value
   */
  static async verifyUrlContains(page: Page, expectedUrl: string): Promise<void> {
    try {
      await expect(page).toHaveURL(new RegExp(expectedUrl));
      Logger.info(`URL contains: "${expectedUrl}"`);
    } catch (error) {
      Logger.error(`URL verification failed: "${expectedUrl}"`, error as Error);
      throw error;
    }
  }

  /**
   * Verify element contains specific text
   */
  static async verifyElementText(page: Page, selector: string, expectedText: string): Promise<void> {
    try {
      await expect(page.locator(selector)).toContainText(expectedText);
      Logger.info(`Element contains text: "${expectedText}"`);
    } catch (error) {
      Logger.error(`Element text verification failed: "${expectedText}"`, error as Error);
      throw error;
    }
  }

  /**
   * Verify element is enabled
   */
  static async verifyElementEnabled(page: Page, selector: string): Promise<void> {
    try {
      await expect(page.locator(selector)).toBeEnabled();
      Logger.info(`Element is enabled: ${selector}`);
    } catch (error) {
      Logger.error(`Element is not enabled: ${selector}`, error as Error);
      throw error;
    }
  }

  /**
   * Verify element is disabled
   */
  static async verifyElementDisabled(page: Page, selector: string): Promise<void> {
    try {
      await expect(page.locator(selector)).toBeDisabled();
      Logger.info(`Element is disabled: ${selector}`);
    } catch (error) {
      Logger.error(`Element is not disabled: ${selector}`, error as Error);
      throw error;
    }
  }

  /**
   * Verify element is checked (for checkboxes/radio buttons)
   */
  static async verifyElementChecked(page: Page, selector: string): Promise<void> {
    try {
      await expect(page.locator(selector)).toBeChecked();
      Logger.info(`Element is checked: ${selector}`);
    } catch (error) {
      Logger.error(`Element is not checked: ${selector}`, error as Error);
      throw error;
    }
  }

  /**
   * Verify element attribute value
   */
  static async verifyElementAttribute(
    page: Page,
    selector: string,
    attribute: string,
    expectedValue: string
  ): Promise<void> {
    try {
      await expect(page.locator(selector)).toHaveAttribute(attribute, expectedValue);
      Logger.info(`Element attribute verified: ${attribute} = ${expectedValue}`);
    } catch (error) {
      Logger.error(
        `Element attribute verification failed: ${attribute} = ${expectedValue}`,
        error as Error
      );
      throw error;
    }
  }

  /**
   * Verify element count
   */
  static async verifyElementCount(
    page: Page,
    selector: string,
    expectedCount: number
  ): Promise<void> {
    try {
      await expect(page.locator(selector)).toHaveCount(expectedCount);
      Logger.info(`Element count verified: ${expectedCount}`);
    } catch (error) {
      Logger.error(`Element count verification failed: ${expectedCount}`, error as Error);
      throw error;
    }
  }

  /**
   * Verify element CSS class
   */
  static async verifyElementClass(page: Page, selector: string, className: string): Promise<void> {
    try {
      const classes = await page.locator(selector).getAttribute('class');
      if (classes && classes.includes(className)) {
        Logger.info(`Element has class: ${className}`);
      } else {
        throw new Error(`Element does not have class: ${className}`);
      }
    } catch (error) {
      Logger.error(`Element class verification failed: ${className}`, error as Error);
      throw error;
    }
  }

  /**
   * Verify element value
   */
  static async verifyElementValue(page: Page, selector: string, expectedValue: string): Promise<void> {
    try {
      const value = await page.locator(selector).inputValue();
      if (value === expectedValue) {
        Logger.info(`Element value verified: ${expectedValue}`);
      } else {
        throw new Error(`Element value mismatch. Expected: ${expectedValue}, Got: ${value}`);
      }
    } catch (error) {
      Logger.error(`Element value verification failed`, error as Error);
      throw error;
    }
  }
}

export default AssertionHelper;
