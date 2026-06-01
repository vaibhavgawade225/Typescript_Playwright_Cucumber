Feature: Leave Management in OrangeHRM

        Background:
            Given User is logged in with valid credentials
              And User is on the dashboard page

        @smoke @regression @apply-leave
        Scenario: Navigate to Apply Leave page
             When User navigates to Leave module Apply Leave section
             Then User should see Apply Leave page
              And User should see leave form with required fields
              And User should see Leave Type dropdown
              And User should see Leave Balance field

        @regression @my-leave
        Scenario: View My Leave list
             When User navigates to Leave module My Leave section
             Then User should see My Leave page
              And User should verify leave list is displayed

        @regression @leave-list
        Scenario: Navigate to Leave List (Admin view)
             When User navigates to Leave module Leave List section
             Then User should see Leave List page
              And User should see leave administration options

        @regression @assign-leave
        Scenario: Navigate to Assign Leave (Admin)
             When User navigates to Leave module Assign Leave section
             Then User should see Assign Leave page

