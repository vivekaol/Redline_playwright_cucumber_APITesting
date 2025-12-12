# Setup Instructions

## Step 1: Create .env file

Create a `.env` file in the root directory with the following content:

```
BASE_URL=http://34.228.36.8
CORPORATE_USERNAME=steve@maildrop.cc
FRANCHISE_USERNAME=siqbal@maildrop.cc
PASSWORD=Admin@12
```

## Step 2: Install Dependencies

```bash
cd C:\eclipse-workspace\playwright_cucumber_APITesting
npm install
```

## Step 3: Install Playwright Browsers

```bash
npx playwright install
```

## Step 4: Run Tests

```bash
# Run all tests
npm test

# Run specific feature
npm run test:login

# Run all features
npm run test:all

# Generate HTML report
npm run test:html
```

## Step 5: View Reports

After running tests, view the HTML report:
- Open `reports/cucumber-report.html` in your browser

