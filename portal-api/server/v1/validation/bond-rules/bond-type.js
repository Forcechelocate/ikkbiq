// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const { orderNumber } = require('../../../utils/error-list-order-number');
const { hasValue } = require('../../../utils/string');

module.exports = (bond, errorList) => {
  const newErrorList = { ...errorList };

  if (!hasValue(bond.bondType)) {
    newErrorList.bondType = {
      order: orderNumber(newErrorList),
      text: 'Enter the Bond type',
    };
  }

  return newErrorList;
};
