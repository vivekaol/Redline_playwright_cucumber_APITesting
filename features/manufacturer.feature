Feature: Manufacturer API
  As an authenticated user
  I want to manage manufacturers
  So that I can perform CRUD operations

  Background:
    Given I have a valid API request context
    And I am logged in as a corporate user

  @Regression @PC-061
  Scenario: Get all manufacturers
    When I get all manufacturers
    Then the response status code should be 200
    And the manufacturer response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-062
  Scenario: Search manufacturers by city
    When I search manufacturers by "city" "Austin"
    Then the response status code should be 200
    And the manufacturer response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-063
  Scenario: Get manufacturer by id
    When I get manufacturer by id 13
    Then the response status code should be 200
    And the manufacturer response should contain data
    And the response time should be less than 2000 milliseconds

  @Regression @PC-064
  Scenario: Create a new manufacturer
    When I create a new manufacturer with the following details:
      | manufacturer_name | email                      | phone          | address           | city   | state | zip_code | country | active_status |
      | Redline Gearworks | info@redlinegearworks.com | +1-555-987-6543 | 123 Industrial Road | Austin | Texas | 73301    | USA     | true |
    Then the response status code should be 201
    And the response time should be less than 2000 milliseconds

  @Regression @PC-065
  Scenario: Update manufacturer
    When I get all manufacturers
    Then the response status code should be 200
    When I update manufacturer with id 13
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds

  @Regression @PC-066
  Scenario: Delete manufacturer
    When I get all manufacturers
    Then the response status code should be 200
    When I delete manufacturer with id 13
    Then the response status code should be 200
    And the response time should be less than 2000 milliseconds
