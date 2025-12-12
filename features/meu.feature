Feature: Mobile Unit (MEU) API
  As an authenticated user
  I want to manage mobile units
  So that I can perform CRUD operations

  Background:
    Given I have a valid API request context
    And I am logged in as a corporate user

  @Regression @PC-028
  Scenario: Get all mobile units
    When I get all mobile units
    Then the response status code should be 200
    And the mobile unit response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-029
  Scenario: Search mobile units by name
    When I search mobile units by "name" "Mobile Unit 3"
    Then the response status code should be 200
    And the mobile unit response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-030
  Scenario: Get mobile unit by id
    When I get mobile unit by id 1
    Then the response status code should be 200
    And the mobile unit response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-031
  Scenario: Create a new mobile unit
    When I create a new mobile unit with franchise id 11 and equipment list
    Then the response status code should be 201
    And the response time should be less than 2000 milliseconds

  @Regression @PC-032
  Scenario: Update mobile unit
    When I update mobile unit with id 2
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds

  @Regression @PC-033
  Scenario: Delete mobile unit
    When I delete mobile unit with id 1
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds
