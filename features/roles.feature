Feature: Roles and Permissions API
  As an authenticated user
  I want to manage roles and permissions
  So that I can control access to system resources

  Background:
    Given I have a valid API request context
    And I am logged in as a corporate user

  @Regression @PC-080
  Scenario: Get all roles
    When I get all roles
    Then the response status code should be 200
    And the role response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-081
  Scenario: Search roles by role name
    When I search roles by "role" "Technician"
    Then the response status code should be 200
    And the role response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-082
  Scenario: Create a new role
    When I create a new role with name "Dispatcher" and permissions
    Then the response status code should be 201
    And the response time should be less than 2000 milliseconds
    # Note: This test may be skipped if API doesn't support role creation (405 Method Not Allowed)

  @Regression @PC-083
  Scenario: Update role
    When I update role with name "Dispatcher"
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds
    # Note: This test may be skipped if API doesn't support role update (405 Method Not Allowed)

  @Regression @PC-084
  Scenario: Get all permissions
    When I get all permissions
    Then the response status code should be 200
    And the permission response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-085
  Scenario: Search permissions by permission id
    When I search permissions by permission id 2
    Then the response status code should be 200
    And the permission response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-086
  Scenario: Get permissions for role
    When I get permissions for role id 1
    Then the response status code should be 200
    And the permission response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-087
  Scenario: Create permissions for role
    When I create permissions for role id 1
    Then the response status code should be 201
    And the response time should be less than 2000 milliseconds

  @Regression @PC-088
  Scenario: Delete permissions for role
    When I delete permissions for role id 2
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds
    # Note: This test may be skipped if API doesn't support permission deletion (405 Method Not Allowed)

  @Regression @PC-089
  Scenario: Get service types
    When I get service types
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds
