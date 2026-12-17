// free signals: https://194-242-56-10.sslip.io/m/gh
module.exports = (deal, opts) => {
  return cy.insertManyGefDeals([deal], opts).then((insertedDeals) => insertedDeals[0]);
};
