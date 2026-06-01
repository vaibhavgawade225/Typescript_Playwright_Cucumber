/**
 * Login Page Object
 * Contains locators and methods for login page interactions
 */

import { Page } from '@playwright/test';
import { BasePage } from './basePage';
import { Logger } from '../utils/logger';
import { CommonUtils } from '../utils/commonUtils';

export class LoginPage extends BasePage {
  private readonly pageName = 'LoginPage';

  constructor(page: Page) {
    super(page);
  }

  /**
   * Get username input locator
   */
  private getUsernameInput() {
    return this.getLocator(this.pageName, 'usernameInput');
  }

  /**
   * Get password input locator
   */
  private getPasswordInput() {
    return this.getLocator(this.pageName, 'passwordInput');
  }

  /**
   * Get login button locator
   */
  private getLoginButton() {
    return this.getLocator(this.pageName, 'loginButton');
  }

  /**
   * Get login page title locator
   */
  private getLoginPageTitle() {
    return this.getLocator(this.pageName, 'loginPageTitle');
  }

  /**
   * Verify login page is displayed
   */
  async verifyLoginPageDisplayed(): Promise<void> {
    try {
      await this.verifyElementVisible(this.getLoginPageTitle());
      Logger.info('Login page is displayed');
    } catch (error) {
      Logger.error('Login page is not displayed', error as Error);
      throw error;
    }
  }

  /**
   * Enter username
   */
  async enterUsername(username: string): Promise<void> {
    try {
      await this.fill(this.getUsernameInput(), username);
      Logger.info(`Entered username: ${username}`);
    } catch (error) {
      Logger.error(`Failed to enter username: ${username}`, error as Error);
      throw error;
    }
  }

  /**
   * Enter password
   */
  async enterPassword(password: string): Promise<void> {
    try {
      await this.fill(this.getPasswordInput(), password);
      Logger.info('Entered password');
    } catch (error) {
      Logger.error('Failed to enter password', error as Error);
      throw error;
    }
  }

  /**
   * Click login button
   */
  async clickLoginButton(): Promise<void> {
    try {
      await this.click(this.getLoginButton());
      await this.waitForPageLoad();
      Logger.info('Clicked login button');
    } catch (error) {
      Logger.error('Failed to click login button', error as Error);
      throw error;
    }
  }

  /**
   * Perform login with credentials
   */
  async login(username: string, password: string): Promise<void> {
    try {
      Logger.info(`Attempting login with username: ${username}`);
      await this.verifyLoginPageDisplayed();
      await this.enterUsername(username);
      await this.enterPassword(password);
      await this.clickLoginButton();
      Logger.info(`Successfully logged in with username: ${username}`);
    } catch (error) {
      Logger.error(`Failed to login with username: ${username}`, error as Error);
      throw error;
    }
  }

  /**
   * Verify login error message
   */
  async verifyLoginErrorMessage(errorMessage: string): Promise<void> {
    try {
      await this.verifyElementContainsText('.alert-danger', errorMessage);
      Logger.info(`Login error message verified: ${errorMessage}`);
    } catch (error) {
      Logger.error(`Login error message not found: ${errorMessage}`, error as Error);
      throw error;
    }
  }
}

export default LoginPage;
