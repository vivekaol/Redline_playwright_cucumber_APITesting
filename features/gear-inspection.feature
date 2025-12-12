Feature: Gear Inspection API
  As an authenticated user
  I want to manage gear inspections
  So that I can track inspection data

  Background:
    Given I have a valid API request context
    And I am logged in as a corporate user

  @Regression @PC-054
  Scenario: Get gear inspection by id
    When I get gear inspection by id 2015
    Then the response status code should be 200
    And the gear inspection response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-055
  Scenario: Get gear inspections by lead id
    When I get gear inspections by lead id 101
    Then the response status code should be 200
    And the gear inspection response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-056
  Scenario: Get gear inspections by lead id and load id
    When I get gear inspections by lead id 101 and load id 1
    Then the response status code should be 200
    And the gear inspection response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-057
  Scenario: Get gear inspections by rosters
    When I get gear inspections by rosters for lead id 101
    Then the response status code should be 200
    And the gear inspection response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-058
  Scenario: Get firefighter inspection information
    When I get firefighter inspection information for lead id 101 and roster id 40
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds

  @Regression @PC-059
  Scenario: Get firefighter view inspection
    When I get firefighter view inspection for lead id 101 and inspection id 2013
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds

  @Regression @PC-060
  Scenario: Create a gear inspection
    When I create a gear inspection with lead id 101
    Then the response status code should be 201
    And the response time should be less than 2000 milliseconds
