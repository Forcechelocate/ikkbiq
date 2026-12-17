// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const { updateGefApplication, logIn } = require('./api');

module.exports = (dealId, payload, opts) => {
  console.info('updateGefApplication::');

  logIn(opts).then((token) => updateGefApplication(dealId, payload, token).then((deal) => deal));
};
