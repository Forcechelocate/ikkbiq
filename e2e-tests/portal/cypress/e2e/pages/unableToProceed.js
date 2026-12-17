// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const page = {
  visit: () => cy.visit('/unable-to-proceed'),
  goToHomepage: () => cy.get('[data-cy="GoToHomepage"]'),
};

module.exports = page;
