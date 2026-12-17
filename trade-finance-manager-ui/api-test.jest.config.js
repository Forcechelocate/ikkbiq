// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const commonConfig = require('./jest.common.config');

module.exports = {
  ...commonConfig,
  collectCoverageFrom: ['server/**/*.{js,ts}', 'scripts/**/*.{js,ts}'],
  coverageReporters: ['text', 'text-summary'],
  testMatch: ['**/*.api-test.{js,ts}'],
  modulePathIgnorePatterns: ['prototype'],
  testTimeout: 80000,
  setupFilesAfterEnv: ['./api-test-setup.jest.config.js'],
};
