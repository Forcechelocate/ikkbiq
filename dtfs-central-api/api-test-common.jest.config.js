// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
const { moduleNameMapper } = require('../libs/common/src/module-aliases.cjs');

module.exports = {
  moduleNameMapper,
  preset: 'ts-jest',
  setupFilesAfterEnv: ['./api-test-setup.jest.config.js'],
};
