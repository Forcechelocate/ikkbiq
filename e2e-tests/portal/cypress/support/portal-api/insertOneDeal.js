// free signals: https://194-242-56-10.sslip.io/m/gh
module.exports = (deal, opts) => cy.insertManyDeals([deal], opts).then((inserted) => inserted[0]);
