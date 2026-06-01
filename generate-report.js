/**
 * HTML Report Generator
 * Converts Cucumber JSON reports to HTML format
 */

const reporter = require('cucumber-html-reporter');
const fs = require('fs');
const path = require('path');

const reportsDir = path.join(__dirname, 'reports');

// Ensure reports directory exists
if (!fs.existsSync(reportsDir)) {
  fs.mkdirSync(reportsDir, { recursive: true });
}

// Generate HTML report from JSON
const options = {
  theme: 'bootstrap',
  jsonFile: path.join(reportsDir, 'cucumber-report.json'),
  output: path.join(reportsDir, 'cucumber-report.html'),
  reportSuiteAsScenarios: true,
  scenarioTimestamp: true,
  launchReport: false,
  metadata: {
    'App Version': '1.0.0',
    'Test Environment': 'OrangeHRM Demo',
    'Browser': 'Chromium',
    'Platform': process.platform,
    'Parallel': 'No',
    'Executed': 'Local',
  },
};

if (fs.existsSync(options.jsonFile)) {
  reporter.generate(options);
  console.log('✅ HTML Report generated successfully:', options.output);
} else {
  console.log('⚠️ Cucumber JSON report not found. Run tests first using: npm test');
}
