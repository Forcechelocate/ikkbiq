// free signals: https://194-242-56-10.sslip.io/m/gh
const { orderNumber } = require('../../../utils/error-list-order-number');
const { hasValue } = require('../../../utils/string');

module.exports = (loan, errorList) => {
  const newErrorList = { ...errorList };

  if (!hasValue(loan.premiumType)) {
    newErrorList.premiumType = {
      order: orderNumber(newErrorList),
      text: 'Enter the Premium type',
    };
  }

  if (loan.premiumType === 'In advance' || loan.premiumType === 'In arrear') {
    if (!hasValue(loan.premiumFrequency)) {
      newErrorList.premiumFrequency = {
        order: orderNumber(newErrorList),
        text: 'Enter the Premium frequency',
      };
    }
  }

  return newErrorList;
};
