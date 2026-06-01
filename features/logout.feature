Feature: Logout functionality in OrangeHRM

        Background:
            Given User is logged in with valid credentials
              And User is on the dashboard page

        @smoke @regression @logout
        Scenario: Successfully logout from dashboard
             When User clicks on logout button
             Then User should be redirected to login page
              And User should see login page is displayed

        @regression @logout @navigation
        Scenario: Logout clears session
             When User clicks on logout button
              And User navigates back using browser back button
             Then User should not be able to access dashboard without logging in again

        @regression @logout @verification
        Scenario: Logout button is visible on dashboard
            Given User is on the dashboard page
             Then User should see logout button is visible
              And User should see logout button is clickable
