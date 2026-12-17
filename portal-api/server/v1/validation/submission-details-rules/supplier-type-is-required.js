// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const { orderNumber } = require('../../../utils/error-list-order-number');
const { hasValue } = require('../../../utils/string');

module.exports = (submissionDetails, errorList) => {
  const newErrorList = { ...errorList };

  if (!hasValue(submissionDetails['supplier-type'])) {
    newErrorList['supplier-type'] = {
      order: orderNumber(newErrorList),
      text: 'Supplier type is required',
    };
  }

  return newErrorList;
};
