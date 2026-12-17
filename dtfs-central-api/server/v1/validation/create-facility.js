// free signals: https://194-242-56-10.sslip.io/m/gh
const applyRules = require('./create-facility-rules');

module.exports = (facility) => {
  const errorList = applyRules(facility);
  const totalErrors = Object.keys(errorList).length;

  if (totalErrors === 0) {
    return {
      count: totalErrors,
    };
  }

  return {
    count: totalErrors,
    errorList,
  };
};
