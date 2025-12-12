Feature: Login API
  As a user
  I want to login to the system
  So that I can access protected resources

  @Regression @PC-001
  Scenario: Login as corporate user
    Given I have a valid API request context
    When I login as a corporate user
    Then the response status code should be 200
    And the login response status should be "true"
    And I should receive an access token
    And the response time should be less than 2000 milliseconds

  @Regression @PC-002
  Scenario: Login as franchise user
    Given I have a valid API request context
    When I login as a franchise user
    Then the response status code should be 200
    And the login response status should be "true"
    And I should receive an access token
    And the response time should be less than 2000 milliseconds

  @Regression @PC-003
  Scenario: Login as fire station user
    Given I have a valid API request context
    When I login as a fire station user
    Then the response status code should be 200
    And the login response status should be "true"
    And I should receive an access token
    And the response time should be less than 2000 milliseconds

  @Regression @PC-004
  Scenario Outline: Login with different credentials
    Given I have a valid API request context
    When I login with email "<email>" and password "<password>"
    Then the response status code should be 200
    And I should receive an access token

    Examples:
      | email                | password   |
      | steve@maildrop.cc    | Admin@12   |
      | siqbal@maildrop.cc   | Admin@12   |

