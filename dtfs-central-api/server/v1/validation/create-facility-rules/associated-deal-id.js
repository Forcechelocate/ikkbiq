// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
const { isNonEmptyString } = require('@ukef/dtfs2-common');
const { orderNumber } = require('../../../utils/error-list-order-number');

module.exports = (facility, errorList) => {
  const newErrorList = { ...errorList };
  const dealId = facility?.dealId;

  if (!isNonEmptyString(dealId)) {
    newErrorList.dealId = {
      order: orderNumber(newErrorList),
      text: 'Enter the Associated deal id',
    };
  }

  return newErrorList;
};
