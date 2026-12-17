// free signals: https://194-242-56-10.sslip.io/m/gh
const applyRules = require('./feedback-rules');

module.exports = (feedback) => {
  const errorList = applyRules(feedback);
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
