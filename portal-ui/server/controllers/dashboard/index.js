// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const { allDeals, removeSingleAllDealsFilter, removeAllDealsFilters } = require('./deals');
const { allFacilities, removeSingleAllFacilitiesFilter, removeAllFacilitiesFilters } = require('./facilities');
const reportsController = require('./reports.controller');

module.exports = {
  allDeals,
  removeSingleAllDealsFilter,
  removeAllDealsFilters,
  allFacilities,
  removeSingleAllFacilitiesFilter,
  removeAllFacilitiesFilters,
  reportsController,
};
