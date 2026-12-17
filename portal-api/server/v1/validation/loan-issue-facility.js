// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const applyRules = require('./loan-issue-facility-rules');

module.exports = (loan, deal) => {
  const errorList = applyRules(loan, deal);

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
