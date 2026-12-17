// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const facilityValue = require('../fields/facility-value');

module.exports = (loan, errorList) => {
  let newErrorList = { ...errorList };

  newErrorList = facilityValue(loan, 'Loan facility value', newErrorList);

  return newErrorList;
};
