// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const { getGefDeal, logIn } = require('./api');

/**
 * Get a Gef deal from the portal API
 * @param {string} deal id
 * @param {object} userDetails
 * @returns {Promise<object>} an object deal from the API
 */
export const getOneGefDeal = (dealId, userDetails) => {
  logIn(userDetails).then((token) => {
    getGefDeal(dealId, token).then((deal) => deal);
  });
};
