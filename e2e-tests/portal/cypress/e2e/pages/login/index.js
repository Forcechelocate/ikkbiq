// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const login = {
  visit: () => cy.visit('/login'),
  resetPasswordLink: () => cy.get('[data-cy="reset-password"]'),
  banks: () => cy.get('[data-cy="banks"]'),
  banksUnavailable: () => cy.get('[data-cy="banks-unavailable"]'),
  products: () => cy.get('[data-cy="products"]'),
  comply: () => cy.get('[data-cy="comply"]'),
  service: () => cy.get('[data-cy="service"]'),
};

module.exports = login;
