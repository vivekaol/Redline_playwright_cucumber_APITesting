Feature: FireStations API
  As an authenticated user
  I want to manage firestations
  So that I can perform CRUD operations

  Background:
    Given I have a valid API request context
    And I am logged in as a corporate user

  @Regression @PC-022
  Scenario: Get all firestations
    When I get all firestations
    Then the response status code should be 200
    And the firestation response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-023
  Scenario: Search firestations by name
    When I search firestations by "fire_station_name" "Central Fire Station"
    Then the response status code should be 200
    And the firestation response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-024
  Scenario: Get firestation by id
    When I get firestation by id 10
    Then the response status code should be 200
    And the firestation response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-025
  Scenario: Get firestation by franchise id
    When I get firestation by franchise id 19
    Then the response status code should be 200
    And the firestation response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-026
  Scenario: Create a new firestation
    When I create a new firestation with the following details:
      | franchise_id | fire_station_name | email                    | phone          | address        | city      | state      | zip_code | country      | latitude | longitude | active_status |
      | 1            | Central Fire Station | central.station@example.com | +1-555-123-4567 | 123 Main Street | Metropolis | StateName | 12345    | CountryName | 40.7128 | -74.0060 | true |
    Then the response status code should be 201
    And the response time should be less than 2000 milliseconds

  @Regression @PC-027
  Scenario: Update firestation
    When I update firestation with id 16
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds
