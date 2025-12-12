Feature: Users API
  As an authenticated user
  I want to manage users
  So that I can perform CRUD operations

  Background:
    Given I have a valid API request context
    And I am logged in as a corporate user

  @Regression @PC-010
  Scenario: Get all users
    When I get all users
    Then the response status code should be 200
    And the user response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-011
  Scenario: Get user by id
    When I get user by id 24
    Then the response status code should be 200
    And the user response should contain data
    And the response time should be less than 5000 milliseconds

  @Regression @PC-012
  Scenario: Search users by email
    When I search users by email "siqbal@maildrop.cc"
    Then the response status code should be 200
    And the user response should contain data
    And the response time should be less than 5000 milliseconds

  @Regression @PC-013
  Scenario: Create and delete a new user
    When I create a new user with random email
    Then the response status code should be 201
    And the response time should be less than 2000 milliseconds
    When I delete the created user
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds

  @Regression @PC-014
  Scenario: Create, update, and delete a user
    When I create a new user with random email
    Then the response status code should be 201
    And the response time should be less than 2000 milliseconds
    When I update the created user
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds
    When I delete the created user
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds

  @Regression @PC-015
  Scenario: Register franchise user with random email
    When I register a franchise user with random email
    Then the response status code should be 201
    And the user registration should be successful
    And the response time should be less than 5000 milliseconds
    When I delete the created user
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds

