// free signals: https://194-242-56-10.sslip.io/m/gh
const { getFacilityValue, getBaseCurrency } = require('../../facility/helpers');

/**
 * Return deal's total facilities amount.
 * @param {object} deal Deal Object
 * @returns {Float} Deal value
 */
const getDealValue = (deal) => {
  const currency = getBaseCurrency(deal.dealSnapshot.facilities);
  return deal.dealSnapshot.facilities.reduce((total, facility) => total + getFacilityValue(facility, currency), 0);
};

module.exports = getDealValue;
