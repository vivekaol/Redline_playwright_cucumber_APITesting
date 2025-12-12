Feature: Leads API
  As an authenticated user
  I want to manage leads
  So that I can track and manage inspection leads

  Background:
    Given I have a valid API request context
    And I am logged in as a corporate user

  @Regression @PC-067
  Scenario: Get all leads
    When I get all leads
    Then the response status code should be 200
    And the lead response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-068
  Scenario: Get leads by franchise id and firestation id
    When I get leads by franchise id 1 and firestation id 11735
    Then the response status code should be 200
    And the lead response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-069
  Scenario: Get lead by id
    When I get lead by id 102
    Then the response status code should be 200
    And the lead response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-070
  Scenario: Search leads by type
    When I search leads by type "INSPECTION"
    Then the response status code should be 200
    And the lead response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-071
  Scenario: Assign technician to lead
    When I assign technician 55 to lead 55
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds

  @Regression @PC-072
  Scenario: Unassign technician from lead
    When I unassign technician from lead 101
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds

  @Regression @PC-073
  Scenario: Update lead
    When I update lead with id 101
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds
