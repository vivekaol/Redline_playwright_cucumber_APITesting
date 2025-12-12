const path = require('path');

module.exports = {
  require: [
    path.resolve(__dirname, 'src/step-definitions/index.ts')
  ],
  requireModule: ['ts-node/register'],
  format: [
    'progress-bar',
    'json:reports/cucumber-report.json',
    'html:reports/cucumber-report.html',
    'message:reports/cucumber-report.ndjson'
  ],
  publishQuiet: true
};

