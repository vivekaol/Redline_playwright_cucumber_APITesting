Feature: Franchises API
  As an authenticated user
  I want to manage franchises
  So that I can perform CRUD operations

  Background:
    Given I have a valid API request context
    And I am logged in as a corporate user

  @Regression @PC-016
  Scenario: Get all franchises
    When I get all franchises
    Then the response status code should be 200
    And the franchise response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-017
  Scenario: Search franchises by email
    When I search franchises by "email" "sales@redlinegearcleaning.com"
    Then the response status code should be 200
    And the franchise response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-018
  Scenario: Get franchise by id
    When I get franchise by id 1
    Then the response status code should be 200
    And the franchise response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-019
  Scenario: Create a new franchise
    When I create a new franchise with the following details:
      | franchise_name | email                | phone          | address        | city   | zip_code | state      | country        | latitude | longitude | active_status |
      | Sample Franchise | sample@email.com | +1234567890   | 123 Main Street | Sample City | 12345 | Sample State | Sample Country | 40.7128 | -74.0060 | true |
    Then the response status code should be 201
    And the response time should be less than 2000 milliseconds

  @Regression @PC-020
  Scenario: Update franchise
    When I update franchise with id 10
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds

  @Regression @PC-021
  Scenario: Delete franchise
    When I delete franchise with id 9
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds
