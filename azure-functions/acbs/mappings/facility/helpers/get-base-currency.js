// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
/**
 * Returns the base currency amongst all the deal's facilities
 * @param {object} facilities Facility object
 * @returns {string | boolean} Currency ID `GBP`, `USD` else `false` as Boolean.
 */
const getBaseCurrency = (facilities) =>
  facilities.reduce(
    (currency, facility) => (facility.facilitySnapshot.currency.id === currency ? currency : false),
    facilities[0].facilitySnapshot.currency.id,
  );

module.exports = getBaseCurrency;
