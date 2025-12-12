Feature: Roster API
  As an authenticated user
  I want to manage rosters
  So that I can perform CRUD operations

  Background:
    Given I have a valid API request context
    And I am logged in as a corporate user

  @Regression @PC-034
  Scenario: Get all rosters
    When I get all rosters
    Then the response status code should be 200
    And the roster response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-035
  Scenario: Search rosters by email
    When I search rosters by "email" "jane.doe@fire.com"
    Then the response status code should be 200
    And the roster response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-036
  Scenario: Get roster by id
    When I get roster by id 2
    Then the response status code should be 200
    And the roster response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-037
  Scenario: Get rosters by firestation id
    When I get rosters by firestation id 10
    Then the response status code should be 200
    And the roster response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-038
  Scenario: Create a new roster
    When I create a new roster with the following details:
      | firestation_id | franchise_id | first_name | middle_name | last_name | email              | phone      | active_status |
      | 10             | 1            | Jane       | M           | Doe       | jane.doe@fire.com | 5551234567 | true |
    Then the response status code should be 201
    And the response time should be less than 2000 milliseconds

  @Regression @PC-039
  Scenario: Update roster
    When I update roster with id 7
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds

  @Regression @PC-040
  Scenario: Delete roster
    When I delete roster with id 7
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds
