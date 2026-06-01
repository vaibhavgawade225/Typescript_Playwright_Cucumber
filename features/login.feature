Feature: Login functionality in OrangeHRM

  Background:
    Given User is on the OrangeHRM login page

  @smoke @regression @data-driven @login
  Scenario Outline: Login with valid credentials
    When User enters username "<Username>"
    And User enters password "<Password>"
    And User clicks login button
    Then User should see the dashboard page
    And User should see welcome message for "<Username>"

  Examples:
    | Username | Password  |
    | Admin    | admin123  |

  @regression @negative @data-driven @login
  Scenario Outline: Login with invalid credentials
    When User enters username "<Username>"
    And User enters password "<Password>"
    And User clicks login button
    Then User should see error message on login page
    And User should see error message contains "<ExpectedError>"

  Examples:
    | Username    | Password      | ExpectedError         |
    | InvalidUser | wrongpassword | Invalid credentials   |
    | Admin       | wrongpassword | Invalid credentials   |
    | testuser    | testpass      | Invalid credentials   |

  @negative @validation @login
  Scenario: Login with empty credentials shows validation
    When User clicks login button without entering credentials
    Then User should see validation error messages
    And Both username and password fields should show Required error

  @negative @validation @data-driven @login
  Scenario Outline: Login with single empty field validation
    When User enters username "<Username>"
    And User enters password "<Password>"
    And User clicks login button
    Then User should see "Required" message for "<EmptyField>" field

  Examples:
    | Username | Password | EmptyField |
    |          | admin123 | username   |
    | Admin    |          | password   |

  @regression @ui @login
  Scenario: Verify login page elements
    Then User should verify username field is visible
    And User should verify password field is visible
    And User should verify login button is visible
    And User should verify "OrangeHRM" logo is displayed

  @regression @data-driven @login
  Scenario Outline: Verify login page displays correct labels
    Then User should see "<Label>" label on login page

  Examples:
    | Label    |
    | Username |
    | Password |
    | Login    |

  @negative @special-characters @login
  Scenario Outline: Login with special characters in credentials
    When User enters username "<Username>"
    And User enters password "<Password>"
    And User clicks login button
    Then User should see error message on login page

  Examples:
    | Username       | Password       |
    | Admin@#$%      | admin123@#$%   |
    | Admin123!      | Password123!   |
    | TestUser-123   | Pass-Word-123  |
