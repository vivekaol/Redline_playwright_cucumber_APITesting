Feature: Gears API
  As an authenticated user
  I want to manage gears
  So that I can perform CRUD operations

  Background:
    Given I have a valid API request context
    And I am logged in as a corporate user

  @Regression @PC-041
  Scenario: Get all gears
    When I get all gears
    Then the response status code should be 200
    And the gear response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-042
  Scenario: Search gears by serial number
    When I search gears by "serial_number" "SN-001-2025"
    Then the response status code should be 200
    And the gear response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-043
  Scenario: Get gear by id
    When I get gear by id 1
    Then the response status code should be 200
    And the gear response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-044
  Scenario: Get gears by roster id
    When I get gears by roster id 8
    Then the response status code should be 200
    And the gear response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-045
  Scenario: Get gears by firestation id
    When I get gears by firestation id 10
    Then the response status code should be 200
    And the gear response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-046
  Scenario: Scan gear by serial number
    When I scan gear by serial number "SN-001-2026"
    Then the response status code should be 200
    And the gear response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-047
  Scenario: Search gear by firestation id
    When I search gear by firestation id 1
    Then the response status code should be 200
    And the gear response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-048
  Scenario: Get gear types
    When I get gear types
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds

  @Regression @PC-049
  Scenario: Get gear status
    When I get gear status
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds

  @Regression @PC-050
  Scenario: Get gear findings by id
    When I get gear findings by id 1
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds

  @Regression @PC-051
  Scenario: Create a new gear
    When I create a new gear with the following details:
      | gear_name      | manufacturer_id | firestation_id | roster_id | serial_number | status      | active_status |
      | Fire Helmet Pro | 12             | 10             | 7         | SN-001-2024  | in_service  | true |
    Then the response status code should be 201
    And the response time should be less than 2000 milliseconds

  @Regression @PC-052
  Scenario: Update gear
    When I update gear with id 1
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds

  @Regression @PC-053
  Scenario: Delete gear
    When I delete gear with id 1
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds
