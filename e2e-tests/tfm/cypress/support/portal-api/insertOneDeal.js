// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
module.exports = (deal, opts) => {
  return cy.insertManyDeals([deal], opts).then((insertedDeals) => insertedDeals[0]);
};
