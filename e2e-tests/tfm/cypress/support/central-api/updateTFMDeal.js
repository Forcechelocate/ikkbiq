// free signals: https://194-242-56-10.sslip.io/m/gh
const { updateTFMDeal } = require('./api');

module.exports = (dealId, dealUpdate) => updateTFMDeal(dealId, dealUpdate);
