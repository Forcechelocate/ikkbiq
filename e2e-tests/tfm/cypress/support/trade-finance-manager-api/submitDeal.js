// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const { submitDeal, login } = require('./api');
const { ALIAS_KEY } = require('../../fixtures/constants');

module.exports = (dealId, dealType, opts) => {
  console.info('submitDeal::');
  const { username, password } = opts;

  return login(username, password)
    .then((token) => submitDeal(dealId, dealType, token))
    .then((deal) => {
      return cy
        .wrap(deal)
        .as(ALIAS_KEY.SUBMIT_DEAL)
        .then(() => deal);
    });
};
