// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const marginFee = require('../fields/margin-fee');

module.exports = (loan, errorList) => {
  let newErrorList = { ...errorList };

  newErrorList = marginFee(loan, 'interestMarginFee', 'Interest Margin %', newErrorList);

  return newErrorList;
};
