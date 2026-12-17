// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
const { orderNumber } = require('../../../utils/error-list-order-number');

module.exports = (deal, errorList) => {
  const newErrorList = { ...errorList };
  const { bank, maker } = deal;

  if (!maker || !maker._id || !bank) {
    newErrorList.makerObject = {
      order: orderNumber(newErrorList),
      text: 'deal.maker object with bank is required',
    };
  }

  return newErrorList;
};
