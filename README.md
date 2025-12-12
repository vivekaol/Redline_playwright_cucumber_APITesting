# API Testing Framework - Playwright TypeScript with Cucumber

This is a complete API testing framework rewritten from Java/RestAssured to Playwright TypeScript with Cucumber BDD framework.

## Project Structure

```
playwright_cucumber_APITesting/
├── package.json
├── tsconfig.json
├── .cucumberrc.js
├── .env
├── .gitignore
├── src/
│   ├── config/
│   │   └── config.ts
│   ├── helpers/
│   │   ├── apiClient.ts
│   │   └── baseTest.ts
│   ├── step-definitions/
│   │   ├── login.steps.ts
│   │   ├── corporates.steps.ts
│   │   ├── users.steps.ts
│   │   ├── franchises.steps.ts
│   │   ├── firestations.steps.ts
│   │   ├── meu.steps.ts
│   │   ├── roster.steps.ts
│   │   ├── gears.steps.ts
│   │   ├── gear-inspection.steps.ts
│   │   ├── manufacturer.steps.ts
│   │   ├── leads.steps.ts
│   │   ├── equipment.steps.ts
│   │   ├── roles.steps.ts
│   │   ├── analytics.steps.ts
│   │   ├── common.steps.ts
│   │   └── index.ts
│   └── types/
│       └── api.types.ts
└── features/
    ├── login.feature
    ├── corporates.feature
    ├── users.feature
    ├── franchises.feature
    ├── firestations.feature
    ├── meu.feature
    ├── roster.feature
    ├── gears.feature
    ├── gear-inspection.feature
    ├── manufacturer.feature
    ├── leads.feature
    ├── equipment.feature
    ├── roles.feature
    └── analytics.feature
```

## Setup Instructions

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install Playwright browsers:**
   ```bash
   npx playwright install
   ```

3. **Configure environment variables:**
   - Create a `.env` file in the root directory with:
   ```
   BASE_URL=http://34.228.36.8
   CORPORATE_USERNAME=steve@maildrop.cc
   FRANCHISE_USERNAME=siqbal@maildrop.cc
   PASSWORD=Admin@12
   ```

## Running Tests

### Basic Commands

```bash
# Run all tests
npm test

# Run specific feature file
npm run test:login

# Run all feature files
npm run test:all

# Generate HTML report
npm run test:html

# Generate JSON report
npm run test:report
```

### Running Tests by Tags

All test scenarios are tagged with `@Regression` and have unique test case IDs (`@PC-001` through `@PC-097`).

```bash
# Run all regression tests
npm test -- --tags "@Regression"

# Run a specific test case by ID
npm test -- --tags "@PC-001"
npm test -- --tags "@PC-002"
npm test -- --tags "@PC-013"

# Run multiple test cases
npm test -- --tags "@PC-001 or @PC-002"
npm test -- --tags "@PC-001 and @PC-002"

# Run tests excluding specific tags
npm test -- --tags "not @PC-001"

# Run tests matching multiple tags
npm test -- --tags "@Regression and @PC-001"
```

### Running Tests by Feature File

```bash
# Run login feature only
npm test -- features/login.feature

# Run corporates feature only
npm test -- features/corporates.feature

# Run users feature only
npm test -- features/users.feature

# Run franchises feature only
npm test -- features/franchises.feature

# Run gears feature only
npm test -- features/gears.feature

# Run multiple feature files
npm test -- features/login.feature features/users.feature
```

### Running Specific Scenarios

```bash
# Run a specific scenario by name (use quotes for names with spaces)
npm test -- --name "Login as corporate user"

# Run scenarios matching a pattern
npm test -- --name "Login"
```

### Advanced Commands

```bash
# Run with verbose output
npm test -- --format progress-bar --format json:reports/cucumber-report.json

# Run with specific format only
npm test -- --format progress-bar

# Run and publish results (if configured)
npm test -- --publish

# Run with world parameters
npm test -- --world-parameters '{"baseUrl":"http://localhost:3000"}'
```

## Test Case IDs Reference

### Login API Tests
- **@PC-001**: Login as corporate user
- **@PC-002**: Login as franchise user
- **@PC-003**: Login as fire station user
- **@PC-004**: Login with different credentials (Scenario Outline)

### Corporates API Tests
- **@PC-006**: Get all corporates
- **@PC-007**: Search corporates by state
- **@PC-008**: Create a new corporate
- **@PC-009**: Update corporate

### Users API Tests
- **@PC-010**: Get all users
- **@PC-011**: Get user by id
- **@PC-012**: Search users by email
- **@PC-013**: Create and delete a new user
- **@PC-014**: Create, update, and delete a user
- **@PC-015**: Register franchise user with random email

### Franchises API Tests
- **@PC-016**: Get all franchises
- **@PC-017**: Search franchises by email
- **@PC-018**: Get franchise by id
- **@PC-019**: Create a new franchise
- **@PC-020**: Update franchise
- **@PC-021**: Delete franchise

### FireStations API Tests
- **@PC-022**: Get all firestations
- **@PC-023**: Search firestations by name
- **@PC-024**: Get firestation by id
- **@PC-025**: Get firestation by franchise id
- **@PC-026**: Create a new firestation
- **@PC-027**: Update firestation

### Mobile Unit (MEU) API Tests
- **@PC-028**: Get all mobile units
- **@PC-029**: Search mobile units by name
- **@PC-030**: Get mobile unit by id
- **@PC-031**: Create a new mobile unit
- **@PC-032**: Update mobile unit
- **@PC-033**: Delete mobile unit

### Roster API Tests
- **@PC-034**: Get all rosters
- **@PC-035**: Search rosters by created_by
- **@PC-036**: Get roster by id
- **@PC-037**: Get rosters by firestation id
- **@PC-038**: Create a new roster
- **@PC-039**: Update roster
- **@PC-040**: Delete roster

### Gears API Tests
- **@PC-041**: Get all gears
- **@PC-042**: Search gears by serial number
- **@PC-043**: Get gear by id
- **@PC-044**: Get gears by roster id
- **@PC-045**: Get gears by firestation id
- **@PC-046**: Scan gear by serial number
- **@PC-047**: Search gear by firestation id
- **@PC-048**: Get gear types
- **@PC-049**: Get gear status
- **@PC-050**: Get gear findings by id
- **@PC-051**: Create a new gear
- **@PC-052**: Update gear
- **@PC-053**: Delete gear

### Gear Inspection API Tests
- **@PC-054**: Get gear inspection by id
- **@PC-055**: Get gear inspections by lead id
- **@PC-056**: Get gear inspections by lead id and load id
- **@PC-057**: Get gear inspections by rosters
- **@PC-058**: Get firefighter inspection information
- **@PC-059**: Get firefighter view inspection
- **@PC-060**: Create a gear inspection

### Manufacturer API Tests
- **@PC-061**: Get all manufacturers
- **@PC-062**: Search manufacturers by city
- **@PC-063**: Get manufacturer by id
- **@PC-064**: Create a new manufacturer
- **@PC-065**: Update manufacturer
- **@PC-066**: Delete manufacturer

### Leads API Tests
- **@PC-067**: Get all leads
- **@PC-068**: Get leads by franchise id and firestation id
- **@PC-069**: Get lead by id
- **@PC-070**: Search leads by type
- **@PC-071**: Assign technician to lead
- **@PC-072**: Unassign technician from lead
- **@PC-073**: Update lead

### Equipment API Tests
- **@PC-074**: Get all equipment
- **@PC-075**: Search equipment by name
- **@PC-076**: Get equipment by id
- **@PC-077**: Create a new equipment
- **@PC-078**: Update equipment
- **@PC-079**: Delete equipment

### Roles and Permissions API Tests
- **@PC-080**: Get all roles
- **@PC-081**: Search roles by role name
- **@PC-082**: Create a new role
- **@PC-083**: Update role
- **@PC-084**: Get all permissions
- **@PC-085**: Search permissions by permission id
- **@PC-086**: Get permissions for role
- **@PC-087**: Create permissions for role
- **@PC-088**: Delete permissions for role
- **@PC-089**: Get service types

### Analytics API Tests
- **@PC-090**: Get inspection analytics
- **@PC-091**: Get dashboard analytics
- **@PC-092**: Get corporate drilldown analytics
- **@PC-093**: Get franchise drilldown analytics
- **@PC-094**: Get firestation drilldown analytics
- **@PC-095**: Get firestation analytics
- **@PC-096**: Get roster analytics
- **@PC-097**: Get PPE inspection report

## Test Reports

After running tests, reports are generated in the `reports/` directory:

- **HTML Report**: `reports/cucumber-report.html` - Open in browser for detailed test results
- **JSON Report**: `reports/cucumber-report.json` - Machine-readable format for CI/CD integration
- **NDJSON Report**: `reports/cucumber-report.ndjson` - Newline-delimited JSON format

### Viewing Reports

```bash
# Generate HTML report and open it
npm run test:html
# Then open reports/cucumber-report.html in your browser

# Generate JSON report
npm run test:report
# View reports/cucumber-report.json
```

## Features

- ✅ Playwright APIRequestContext for HTTP requests
- ✅ Cucumber BDD framework with Gherkin syntax
- ✅ TypeScript for type safety
- ✅ Environment variable configuration
- ✅ Reusable API client with token management
- ✅ Step definitions for all API endpoints
- ✅ Feature files covering all test scenarios
- ✅ Test case tagging with @Regression and unique IDs
- ✅ Random user generation to avoid email conflicts
- ✅ Automatic cleanup of test data

## API Endpoints Covered

- **Login API**: Corporate, Franchise, Fire Station user login
- **Corporates API**: GET, POST, PUT, Search operations
- **Users API**: GET, POST, PUT, DELETE, Search, Registration operations
- **Franchises API**: GET, POST, PUT, DELETE, Search operations
- **FireStations API**: GET, POST, PUT, Search operations, Get by franchise
- **Mobile Unit (MEU) API**: GET, POST, PUT, DELETE, Search operations
- **Roster API**: GET, POST, PUT, DELETE, Search operations, Get by firestation
- **Gears API**: GET, POST, PUT, DELETE, Search, Scan by serial, Get by roster/firestation, Gear types, Gear status, Gear findings
- **Gear Inspection API**: GET, POST, Multiple inspection views and filters
- **Manufacturer API**: GET, POST, PUT, DELETE, Search operations
- **Leads API**: GET, PUT, Search, Technician assignment/unassignment
- **Equipment API**: GET, POST, PUT, DELETE, Search operations
- **Roles & Permissions API**: GET, POST, PUT, DELETE, Search operations, Service types
- **Analytics API**: Inspection analytics, Dashboard analytics, Corporate/Franchise/Firestation drilldown, Roster analytics, PPE inspection reports

## Configuration

Edit `src/config/config.ts` or `.env` file to update:
- Base URL
- API endpoints
- User credentials
- Timeout values

## Troubleshooting

### Common Issues

1. **Step definitions not found**: Ensure `ts-node` is installed and `.cucumberrc.js` is configured correctly
2. **Environment variables not loading**: Verify `.env` file exists in root directory
3. **API connection errors**: Check `BASE_URL` in `.env` file and network connectivity
4. **Email already exists**: Tests use random emails to avoid conflicts, but if issues persist, check API state

### Debug Mode

```bash
# Run with debug output
DEBUG=* npm test

# Run specific test with verbose logging
npm test -- --tags "@PC-001" --format progress-bar
```

