module.exports = {
  default: {
    require: [
      'dist/hooks/hooks.js',
      'dist/step-definitions/**/*.js'
    ],
    requireModule: ['ts-node/register'],
    format: [
      'progress-bar',
      'html:' + require('path').join(__dirname, 'temp/reports/cucumber-report.html'),
      'json:' + require('path').join(__dirname, 'temp/reports/cucumber-report.json')
    ],
    formatOptions: {
      snippetInterface: 'async-await'
    },
    parallel: 1,
    retry: 0,
    timeout: 60000,
    hookTimeout: 60000
  },
  smoke: {
    tags: '@smoke',
    require: [
      'dist/hooks/hooks.js',
      'dist/step-definitions/**/*.js'
    ],
    requireModule: ['ts-node/register'],
    format: [
      'progress-bar',
      'html:' + require('path').join(__dirname, 'temp/reports/cucumber-report-smoke.html'),
      'json:' + require('path').join(__dirname, 'temp/reports/cucumber-report-smoke.json')
    ],
    formatOptions: {
      snippetInterface: 'async-await'
    },
    parallel: 1,
    timeout: 60000,
    hookTimeout: 60000
  },
  regression: {
    tags: '@regression',
    require: [
      'dist/hooks/hooks.js',
      'dist/step-definitions/**/*.js'
    ],
    requireModule: ['ts-node/register'],
    format: [
      'progress-bar',
      'html:' + require('path').join(__dirname, 'temp/reports/cucumber-report-regression.html'),
      'json:' + require('path').join(__dirname, 'temp/reports/cucumber-report-regression.json')
    ],
    formatOptions: {
      snippetInterface: 'async-await'
    },
    parallel: 1,
    timeout: 60000,
    hookTimeout: 60000
  },
  negative: {
    tags: '@negative',
    require: [
      'dist/hooks/hooks.js',
      'dist/step-definitions/**/*.js'
    ],
    requireModule: ['ts-node/register'],
    format: [
      'progress-bar',
      'html:' + require('path').join(__dirname, 'temp/reports/cucumber-report-negative.html'),
      'json:' + require('path').join(__dirname, 'temp/reports/cucumber-report-negative.json')
    ],
    formatOptions: {
      snippetInterface: 'async-await'
    },
    parallel: 1,
    timeout: 60000,
    hookTimeout: 60000
  }
};
