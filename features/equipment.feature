Feature: Equipment API
  As an authenticated user
  I want to manage equipment
  So that I can perform CRUD operations

  Background:
    Given I have a valid API request context
    And I am logged in as a corporate user

  @Regression @PC-074
  Scenario: Get all equipment
    When I get all equipment
    Then the response status code should be 200
    And the equipment response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-075
  Scenario: Search equipment by name
    When I search equipment by "equipment_name" "Thermal Camera XT-400"
    Then the response status code should be 200
    And the equipment response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-076
  Scenario: Get equipment by id
    When I get equipment by id 2
    Then the response status code should be 200
    And the equipment response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-077
  Scenario: Create a new equipment
    When I create a new equipment with the following details:
      | equipment_name      | manufacturer_id | model  | serial_number | purchase_date | warranty_expiry | firestation_id | roster_id | status | active_status |
      | Thermal Camera XT-400 | 2              | XT-400 | XT200-000123 | 2024-08-15    | 2026-08-15      | 1             | 1         | active | true |
    Then the response status code should be 201
    And the response time should be less than 2000 milliseconds

  @Regression @PC-078
  Scenario: Update equipment
    When I update equipment with id 2
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds

  @Regression @PC-079
  Scenario: Delete equipment
    When I delete equipment with id 2
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds
