// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
const mapUkefExposure = require('./mapUkefExposure');
const mapPremiumSchedule = require('./mapPremiumSchedule');
const mapPremiumTotals = require('./mapPremiumTotals');

const mapFacilityTfm = (facilityTfm, dealTfm, facility) => ({
  ...facilityTfm,
  ukefExposure: mapUkefExposure(facilityTfm, facility),
  premiumSchedule: mapPremiumSchedule(facilityTfm?.premiumSchedule),
  premiumTotals: mapPremiumTotals(facilityTfm?.premiumSchedule),
  creditRating: dealTfm.exporterCreditRating,
});

module.exports = mapFacilityTfm;
