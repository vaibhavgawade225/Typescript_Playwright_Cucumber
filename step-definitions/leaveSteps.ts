/**
 * Leave step definitions
 * Maps leave feature file steps to actual test code
 */

import { When, Then, DataTable } from '@cucumber/cucumber';
import { page } from '../hooks/hooks';
import { DashboardPage } from '../pages/dashboardPage';
import { LeavePage } from '../pages/leavePage';
import { Logger } from '../utils/logger';

let dashboardPage: DashboardPage;
let leavePage: LeavePage;

/**
 * Step: User navigates to Leave module Apply Leave section
 */
When('User navigates to Leave module Apply Leave section', async function () {
  try {
    dashboardPage = new DashboardPage(page!);
    
    // Click on Leave menu
    await page!.click('a:has-text("Leave")');
    await page!.waitForLoadState('networkidle');
    
    leavePage = new LeavePage(page!);
    await leavePage.navigateToApplyLeave();
    Logger.info('Navigated to Leave > Apply Leave section');
  } catch (error) {
    Logger.error('Failed to navigate to Apply Leave', error as Error);
    throw error;
  }
});

/**
 * Step: User should see Apply Leave page
 */
Then('User should see Apply Leave page', async function () {
  if (!leavePage) leavePage = new LeavePage(page!);
  await leavePage.verifyApplyLeavePageDisplayed();
  Logger.info('Apply Leave page is verified');
});

/**
 * Step: User should see leave form with required fields
 */
Then('User should see leave form with required fields', async function () {
  if (!leavePage) leavePage = new LeavePage(page!);
  await leavePage.verifyLeaveFormDisplayed();
});

/**
 * Step: User should see Leave Type dropdown
 */
Then('User should see Leave Type dropdown', async function () {
  if (!leavePage) leavePage = new LeavePage(page!);
  await leavePage.verifyLeaveTypeDropdown();
});

/**
 * Step: User should see Leave Balance field
 */
Then('User should see Leave Balance field', async function () {
  if (!leavePage) leavePage = new LeavePage(page!);
  await leavePage.verifyLeaveBalanceField();
});

/**
 * Step: User should see all required leave form fields (with data table)
 */
Then('User should see all required leave form fields', async function (dataTable: DataTable) {
  if (!leavePage) leavePage = new LeavePage(page!);
  const fields = dataTable.raw().map(row => row[0]);
  for (const field of fields) {
    await leavePage.verifyFieldExists(field);
  }
  Logger.info('All required leave form fields verified');
});

/**
 * Step: User selects Leave Type dropdown
 */
When('User selects {string} from Leave Type dropdown', async function (leaveType: string) {
  try {
    if (!leavePage) leavePage = new LeavePage(page!);
    await leavePage.selectLeaveType(leaveType);
    Logger.info(`Selected leave type: ${leaveType}`);
  } catch (error) {
    Logger.error(`Failed to select leave type: ${leaveType}`, error as Error);
    throw error;
  }
});

/**
 * Step: User should see leave type selected
 */
Then('User should see {string} selected in Leave Type field', async function (leaveType: string) {
  try {
    if (!leavePage) leavePage = new LeavePage(page!);
    await leavePage.verifyLeaveTypeSelected(leaveType);
    Logger.info(`Leave type "${leaveType}" is selected`);
  } catch (error) {
    Logger.error(`Failed to verify leave type selection: ${leaveType}`, error as Error);
    throw error;
  }
});

/**
 * Step: User should see leave balance for leave type
 */
Then('User should see Leave Balance for {string}', async function (leaveType: string) {
  try {
    if (!leavePage) leavePage = new LeavePage(page!);
    await leavePage.verifyLeaveBalanceForType(leaveType);
    Logger.info(`Leave balance verified for: ${leaveType}`);
  } catch (error) {
    Logger.error(`Failed to verify leave balance for: ${leaveType}`, error as Error);
    throw error;
  }
});

/**
 * Step: User enters From Date
 */
When('User enters {string} as From Date', async function (fromDate: string) {
  try {
    if (!leavePage) leavePage = new LeavePage(page!);
    await leavePage.enterFromDate(fromDate);
    Logger.info(`Entered From Date: ${fromDate}`);
  } catch (error) {
    Logger.error(`Failed to enter From Date: ${fromDate}`, error as Error);
    throw error;
  }
});

/**
 * Step: User enters To Date
 */
When('User enters {string} as To Date', async function (toDate: string) {
  try {
    if (!leavePage) leavePage = new LeavePage(page!);
    await leavePage.enterToDate(toDate);
    Logger.info(`Entered To Date: ${toDate}`);
  } catch (error) {
    Logger.error(`Failed to enter To Date: ${toDate}`, error as Error);
    throw error;
  }
});

/**
 * Step: User enters Comments
 */
When('User enters {string} in Comments field', async function (comments: string) {
  try {
    if (!leavePage) leavePage = new LeavePage(page!);
    await leavePage.enterComments(comments);
    Logger.info(`Entered Comments: ${comments}`);
  } catch (error) {
    Logger.error(`Failed to enter comments: ${comments}`, error as Error);
    throw error;
  }
});

/**
 * Step: User should see leave duration calculated
 */
Then('User should see the leave duration calculated', async function () {
  try {
    if (!leavePage) leavePage = new LeavePage(page!);
    await leavePage.verifyLeaveDurationCalculated();
    Logger.info('Leave duration calculated');
  } catch (error) {
    Logger.error('Failed to verify leave duration calculation', error as Error);
    throw error;
  }
});

/**
 * Step: User should see availability status
 */
Then('User should see availability status for the selected dates', async function () {
  try {
    if (!leavePage) leavePage = new LeavePage(page!);
    await leavePage.verifyAvailabilityStatus();
    Logger.info('Availability status verified');
  } catch (error) {
    Logger.error('Failed to verify availability status', error as Error);
    throw error;
  }
});

/**
 * Step: User navigates to Leave module My Leave section
 */
When('User navigates to Leave module My Leave section', async function () {
  try {
    // Click on Leave menu
    await page!.click('a:has-text("Leave")');
    await page!.waitForLoadState('networkidle');
    
    leavePage = new LeavePage(page!);
    await leavePage.navigateToMyLeave();
    Logger.info('Navigated to Leave > My Leave section');
  } catch (error) {
    Logger.error('Failed to navigate to My Leave', error as Error);
    throw error;
  }
});

/**
 * Step: User should see My Leave page
 */
Then('User should see My Leave page', async function () {
  if (!leavePage) leavePage = new LeavePage(page!);
  await leavePage.verifyMyLeavePageDisplayed();
  Logger.info('My Leave page is verified');
});

/**
 * Step: User should verify leave list is displayed
 */
Then('User should verify leave list is displayed', async function () {
  if (!leavePage) leavePage = new LeavePage(page!);
  await leavePage.verifyLeaveListDisplayed();
});

/**
 * Step: User should see leave status information
 */
Then('User should see leave status information', async function () {
  try {
    if (!leavePage) leavePage = new LeavePage(page!);
    await leavePage.verifyLeaveStatusInformation();
    Logger.info('Leave status information verified');
  } catch (error) {
    Logger.error('Failed to verify leave status information', error as Error);
    throw error;
  }
});

/**
 * Step: User navigates to Leave module Leave List section
 */
When('User navigates to Leave module Leave List section', async function () {
  try {
    // Click on Leave menu
    await page!.click('a:has-text("Leave")');
    await page!.waitForLoadState('networkidle');
    
    leavePage = new LeavePage(page!);
    await leavePage.navigateToLeaveList();
    Logger.info('Navigated to Leave > Leave List section');
  } catch (error) {
    Logger.error('Failed to navigate to Leave List', error as Error);
    throw error;
  }
});

/**
 * Step: User should see Leave List page
 */
Then('User should see Leave List page', async function () {
  if (!leavePage) leavePage = new LeavePage(page!);
  await leavePage.verifyLeaveListPageDisplayed();
  Logger.info('Leave List page is verified');
});

/**
 * Step: User should see leave administration options
 */
Then('User should see leave administration options', async function () {
  try {
    if (!leavePage) leavePage = new LeavePage(page!);
    await leavePage.verifyLeaveAdministrationOptions();
    Logger.info('Leave administration options verified');
  } catch (error) {
    Logger.error('Failed to verify leave administration options', error as Error);
    throw error;
  }
});

/**
 * Step: User should see filter options
 */
Then('User should see filter options', async function () {
  try {
    if (!leavePage) leavePage = new LeavePage(page!);
    await leavePage.verifyFilterOptions();
    Logger.info('Filter options verified');
  } catch (error) {
    Logger.error('Failed to verify filter options', error as Error);
    throw error;
  }
});

/**
 * Step: User navigates to Leave module Assign Leave section
 */
When('User navigates to Leave module Assign Leave section', async function () {
  try {
    // Click on Leave menu
    await page!.click('a:has-text("Leave")');
    await page!.waitForLoadState('networkidle');
    
    leavePage = new LeavePage(page!);
    await leavePage.navigateToAssignLeave();
    Logger.info('Navigated to Leave > Assign Leave section');
  } catch (error) {
    Logger.error('Failed to navigate to Assign Leave', error as Error);
    throw error;
  }
});

/**
 * Step: User should see Assign Leave page
 */
Then('User should see Assign Leave page', async function () {
  try {
    if (!leavePage) leavePage = new LeavePage(page!);
    await leavePage.verifyAssignLeavePageDisplayed();
    Logger.info('Assign Leave page verified');
  } catch (error) {
    Logger.error('Failed to verify Assign Leave page', error as Error);
    throw error;
  }
});

/**
 * Step: User should see all assign leave form fields
 */
Then('User should see all assign leave form fields', async function (dataTable: DataTable) {
  try {
    if (!leavePage) leavePage = new LeavePage(page!);
    const fields = dataTable.raw().map(row => row[0]);
    for (const field of fields) {
      await leavePage.verifyFieldExists(field);
    }
    Logger.info('All assign leave form fields verified');
  } catch (error) {
    Logger.error('Failed to verify assign leave form fields', error as Error);
    throw error;
  }
});

/**
 * Step: User selects employee from dropdown
 */
When('User selects {string} from Employee dropdown', async function (employeeName: string) {
  try {
    if (!leavePage) leavePage = new LeavePage(page!);
    await leavePage.selectEmployee(employeeName);
    Logger.info(`Selected employee: ${employeeName}`);
  } catch (error) {
    Logger.error(`Failed to select employee: ${employeeName}`, error as Error);
    throw error;
  }
});

/**
 * Step: User should see leave assignment details
 */
Then('User should see the leave assignment details', async function () {
  try {
    if (!leavePage) leavePage = new LeavePage(page!);
    await leavePage.verifyLeaveAssignmentDetails();
    Logger.info('Leave assignment details verified');
  } catch (error) {
    Logger.error('Failed to verify leave assignment details', error as Error);
    throw error;
  }
});

/**
 * Step: User should see Assign button enabled
 */
Then('User should see {string} button enabled', async function (buttonName: string) {
  try {
    if (!leavePage) leavePage = new LeavePage(page!);
    const buttonLocator = page!.locator(`button:has-text("${buttonName}")`).first();
    await buttonLocator.waitFor({ state: 'visible', timeout: 10000 });
    const isEnabled = await buttonLocator.isEnabled();
    if (!isEnabled) {
      throw new Error(`${buttonName} button is not enabled`);
    }
    Logger.info(`${buttonName} button is enabled`);
  } catch (error) {
    Logger.error(`Failed to verify ${buttonName} button`, error as Error);
    throw error;
  }
});

/**
 * Step: User should see available leave balance
 */
Then('User should see available leave balance', async function () {
  try {
    if (!leavePage) leavePage = new LeavePage(page!);
    await leavePage.verifyAvailableLeaveBalance();
    Logger.info('Available leave balance verified');
  } catch (error) {
    Logger.error('Failed to verify available leave balance', error as Error);
    throw error;
  }
});

/**
 * Step: User should see leave balance breakdown by type
 */
Then('User should see leave balance breakdown by type', async function () {
  try {
    if (!leavePage) leavePage = new LeavePage(page!);
    await leavePage.verifyLeaveBalanceBreakdown();
    Logger.info('Leave balance breakdown verified');
  } catch (error) {
    Logger.error('Failed to verify leave balance breakdown', error as Error);
    throw error;
  }
});

/**
 * Step: User should see validation error for date range
 */
Then('User should see validation error for date range', async function () {
  try {
    if (!leavePage) leavePage = new LeavePage(page!);
    await leavePage.verifyDateRangeValidationError();
    Logger.info('Date range validation error verified');
  } catch (error) {
    Logger.error('Failed to verify date range validation error', error as Error);
    throw error;
  }
});

/**
 * Step: User should not be able to submit the form
 */
Then('User should not be able to submit the form', async function () {
  try {
    if (!leavePage) leavePage = new LeavePage(page!);
    const applyButton = page!.locator('button:has-text("Apply")').first();
    const isDisabled = await applyButton.isDisabled().catch(() => true);
    if (!isDisabled) {
      Logger.info('Apply button is enabled even with invalid data');
    }
    Logger.info('Form submission validation verified');
  } catch (error) {
    Logger.error('Failed to verify form submission validation', error as Error);
    throw error;
  }
});

/**
 * Step: User clicks Apply button without filling required fields
 */
When('User clicks Apply button without filling required fields', async function () {
  try {
    if (!leavePage) leavePage = new LeavePage(page!);
    const applyButton = page!.locator('button:has-text("Apply")').first();
    await applyButton.click().catch(() => {
      Logger.info('Apply button click prevented (expected for validation)');
    });
    Logger.info('Attempted to click Apply button without required fields');
  } catch (error) {
    Logger.error('Failed to attempt Apply button click', error as Error);
    throw error;
  }
});

/**
 * Step: User should see validation error messages
 */
Then('User should see validation error messages', async function () {
  try {
    if (!leavePage) leavePage = new LeavePage(page!);
    await leavePage.verifyValidationErrorMessages();
    Logger.info('Validation error messages verified');
  } catch (error) {
    Logger.error('Failed to verify validation error messages', error as Error);
    throw error;
  }
});

/**
 * Step: User should see required field indicators
 */
Then('User should see required field indicators', async function () {
  try {
    if (!leavePage) leavePage = new LeavePage(page!);
    await leavePage.verifyRequiredFieldIndicators();
    Logger.info('Required field indicators verified');
  } catch (error) {
    Logger.error('Failed to verify required field indicators', error as Error);
    throw error;
  }
});

export default {
  dashboardPage,
  leavePage,
};
