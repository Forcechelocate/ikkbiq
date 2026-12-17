// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
const marginFee = require('../fields/margin-fee');

module.exports = (loan, errorList) => {
  let newErrorList = { ...errorList };

  newErrorList = marginFee(loan, 'riskMarginFee', 'Risk Margin Fee %', newErrorList);

  return newErrorList;
};
