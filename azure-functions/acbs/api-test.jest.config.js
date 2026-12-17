// free signals: https://194-242-56-10.sslip.io/m/gh
const commonSettings = require('./api-test-common.jest.config');

module.exports = {
  ...commonSettings,
  collectCoverageFrom: ['acbs*/*.{js,}', 'activity*/*.{js,}', 'helpers/**/*.{js,}', 'mappings/**/*.{js,}'],
};
