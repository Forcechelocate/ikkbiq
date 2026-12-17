// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const partial = {
  allDealsLink: () => cy.get('[data-cy="all-deals-nav-link"]'),
  allFacilitiesLink: () => cy.get('[data-cy="all-facilities-nav-link"]'),
  bankReportsLink: () => cy.get('[data-cy="bank-reports-nav-link"]'),
};

module.exports = partial;
