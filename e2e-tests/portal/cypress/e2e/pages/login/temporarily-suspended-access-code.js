// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const temporarilySuspendedAccessCode = {
  visit: () => cy.visit('/login/temporarily-suspended-access-code'),
  heading: () => cy.get('[data-cy="account-temporarily-suspended-heading"]'),
  message: () => cy.get('[data-cy="account-temporarily-suspended-message"]'),
  contactUsEmail: () => cy.get('[data-cy="contact-us-email"]'),
  contactUsTimeframe: () => cy.get('[data-cy="contact-us-timeframe"]'),
};

module.exports = temporarilySuspendedAccessCode;
