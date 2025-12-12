Feature: Analytics API
  As an authenticated user
  I want to view analytics data
  So that I can analyze system performance and metrics

  Background:
    Given I have a valid API request context
    And I am logged in as a corporate user

  @Regression @PC-090
  Scenario: Get inspection analytics
    When I get inspection analytics for lead id 102
    Then the response status code should be 200
    And the analytics response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-091
  Scenario: Get dashboard analytics
    When I get dashboard analytics for franchise id 27 and firestation id 26
    Then the response status code should be 200
    And the analytics response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-092
  Scenario: Get corporate drilldown analytics
    When I get corporate drilldown analytics
    Then the response status code should be 200
    And the analytics response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-093
  Scenario: Get franchise drilldown analytics
    When I get franchise drilldown analytics for franchise id 1
    Then the response status code should be 200
    And the analytics response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-094
  Scenario: Get firestation drilldown analytics
    When I get firestation drilldown analytics for franchise id 1
    Then the response status code should be 200
    And the analytics response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-095
  Scenario: Get firestation analytics
    When I get firestation analytics for firestation id 15018
    Then the response status code should be 200
    And the analytics response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-096
  Scenario: Get roster analytics
    When I get roster analytics for roster id 25
    Then the response status code should be 200
    And the analytics response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-097
  Scenario: Get PPE inspection report
    When I get PPE inspection report for lead id 101
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds
