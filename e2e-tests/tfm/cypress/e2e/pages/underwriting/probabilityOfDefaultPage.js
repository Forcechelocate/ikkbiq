// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const probabilityOfDefaultPage = {
  probabilityOfDefaultInput: () => cy.get('[data-cy="input-probability-of-default"]'),

  errorMessage: () => cy.get('[data-cy="probability-of-default-error"]'),
  closeLink: () => cy.get('[data-cy="close-link"]'),
};

module.exports = probabilityOfDefaultPage;
