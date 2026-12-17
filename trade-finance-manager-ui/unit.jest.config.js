// free signals: https://194-242-56-10.sslip.io/m/gh
const commonConfig = require('./jest.common.config');

module.exports = {
  ...commonConfig,
  collectCoverageFrom: ['server/**/*.{js,ts}', 'scripts/**/*.{js,ts}'],
  coverageReporters: ['text', 'text-summary'],
  testMatch: ['**/*.test.{js,ts}', '**/*.component-test.{js,ts}'],
  modulePathIgnorePatterns: ['prototype'],
};
