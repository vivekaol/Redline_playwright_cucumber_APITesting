Feature: Corporates API
  As an authenticated user
  I want to manage corporates
  So that I can perform CRUD operations

  Background:
    Given I have a valid API request context
    And I am logged in as a corporate user

  @Regression @PC-006
  Scenario: Get all corporates
    When I get all corporates
    Then the response status code should be 200
    And the corporate response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-007
  Scenario: Search corporates by state
    When I search corporates by state "Massachusetts"
    Then the response status code should be 200
    And the corporate response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-008
  Scenario: Create a new corporate
    When I create a new corporate with the following details:
      | email                | password            | role_id | first_name | last_name | contact_phone      | address        | city   | state      | zip_code | corporate_id | franchise_id | firestation_id |
      | john.doe@example.com | StrongPassword123! | 2       | John       | Doe       | +1-555-987-6543   | 456 Elm Street | Gotham | StateName  | 54321    | 1            | 1            | 10             |
    Then the response status code should be 201
    And the response time should be less than 2000 milliseconds

  @Regression @PC-009
  Scenario: Update corporate
    When I update corporate with id 23
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds

