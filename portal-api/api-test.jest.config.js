// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const commonConfig = require('./jest.common.config');

module.exports = {
  ...commonConfig,
  collectCoverageFrom: ['src/**/*.{js,ts}'],
  coverageReporters: ['text', 'text-summary'],
  testMatch: ['**/*.api-test.{js,ts}'],
  setupFilesAfterEnv: ['./api-test-setup.jest.config.js'],
  testTimeout: 80000,
  workerIdleMemoryLimit: '3200MB',
};
