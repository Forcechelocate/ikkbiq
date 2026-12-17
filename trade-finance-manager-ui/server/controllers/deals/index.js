// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const { renderDealsOrFacilitiesPage, queryDealsOrFacilities } = require('../helpers');

const getDeals = (req, res) => renderDealsOrFacilitiesPage('deals', req, res);
const queryDeals = (req, res) => queryDealsOrFacilities('deals', req, res);

module.exports = {
  getDeals,
  queryDeals,
};
