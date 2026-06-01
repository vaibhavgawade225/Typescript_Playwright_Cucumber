#!/usr/bin/env node

/**
 * Project Verification Script
 * Verifies the complete automation framework structure
 */

const fs = require('fs');
const path = require('path');

const projectRoot = __dirname;
const requiredDirs = [
  'features',
  'step-definitions',
  'pages',
  'hooks',
  'utils',
  'config',
  'locators',
  'test-data',
  'reports',
  'screenshots',
  'dist',
  'logs',
];

const requiredFiles = [
  'package.json',
  'tsconfig.json',
  'cucumber.js',
  '.env',
  '.env.example',
  '.eslintrc.js',
  '.prettierrc.json',
  '.gitignore',
  'README.md',
  'features/login.feature',
  'features/timesheet.feature',
  'features/logout.feature',
  'step-definitions/loginSteps.ts',
  'step-definitions/timesheetSteps.ts',
  'step-definitions/logoutSteps.ts',
  'pages/basePage.ts',
  'pages/loginPage.ts',
  'pages/dashboardPage.ts',
  'pages/timesheetPage.ts',
  'pages/myTimesheetPage.ts',
  'hooks/hooks.ts',
  'utils/logger.ts',
  'utils/waitHelper.ts',
  'utils/commonUtils.ts',
  'utils/assertionHelper.ts',
  'config/config.ts',
  'locators/locators.json',
  'test-data/timesheetData.json',
];

console.log('🔍 OrangeHRM Automation Framework - Project Verification\n');
console.log('=' .repeat(60));

// Check directories
console.log('\n📁 Checking Required Directories:');
let allDirsExist = true;
requiredDirs.forEach((dir) => {
  const dirPath = path.join(projectRoot, dir);
  if (fs.existsSync(dirPath)) {
    console.log(`✅ ${dir}/`);
  } else {
    console.log(`❌ ${dir}/ - MISSING`);
    allDirsExist = false;
  }
});

// Check files
console.log('\n📄 Checking Required Files:');
let allFilesExist = true;
requiredFiles.forEach((file) => {
  const filePath = path.join(projectRoot, file);
  if (fs.existsSync(filePath)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} - MISSING`);
    allFilesExist = false;
  }
});

// Summary
console.log('\n' + '='.repeat(60));
console.log('\n📊 Verification Summary:');
if (allDirsExist && allFilesExist) {
  console.log('✅ All required directories and files are present!');
  console.log('\n🚀 Next Steps:');
  console.log('1. npm install          - Install dependencies (if not done)');
  console.log('2. npm run compile      - Compile TypeScript');
  console.log('3. npm test             - Run all tests');
  console.log('4. npm run test:smoke   - Run smoke tests');
  console.log('5. npm run test:regression - Run regression tests');
  console.log('6. npm run report       - Generate HTML report');
  console.log('\n✨ Happy Testing!\n');
} else {
  console.log('❌ Some required directories or files are missing.');
  console.log('Please ensure all files and directories are created correctly.\n');
}
