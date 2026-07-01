# SauceDemo Playwright Framework

This project implements a scalable Playwright + TypeScript + Playwright Test automation framework for SauceDemo using the Page Object Model (POM), reusable fixtures, externalized configuration, screenshots on failures, and HTML/JSON reporting.

## Structure

- tests/: feature-based test suites
- pages/: page object classes
- utils/: shared configuration and test data helpers
- screenshots/: captured failure screenshots
- reports/: HTML and JSON reporting artifacts

## Setup

1. Install Node.js 18+.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Install Playwright browsers:
   ```bash
   npx playwright install chromium
   ```

## Run Tests

- Run all tests:
  ```bash
  npm test
  ```
- Run in headed mode:
  ```bash
  npm run test:headed
  ```
- Open HTML report:
  ```bash
  npm run report
  ```

## Notes

- Screenshots are stored in the screenshots folder when a test fails.
- Reports are generated in the reports folder.
- Base URL and credentials can be adjusted in utils/config.ts.
