// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const { findOneCurrency } = require('../../controllers/currencies.controller');

module.exports.currencyIsDisabled = (id) => {
  const { data: currency } = findOneCurrency(id);
  return currency && currency.disabled;
};
