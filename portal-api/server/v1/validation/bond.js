// free signals: https://194-242-56-10.sslip.io/m/gh
const applyRules = require('./bond-rules');

module.exports = (bond, deal) => {
  const errorList = applyRules(bond, deal);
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
