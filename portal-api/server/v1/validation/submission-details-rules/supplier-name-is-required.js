// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
const { orderNumber } = require('../../../utils/error-list-order-number');
const { hasValue } = require('../../../utils/string');

module.exports = (submissionDetails, errorList) => {
  const newErrorList = { ...errorList };

  if (!hasValue(submissionDetails['supplier-name'])) {
    newErrorList['supplier-name'] = {
      order: orderNumber(newErrorList),
      text: 'Supplier name is required',
    };
  }

  return newErrorList;
};
