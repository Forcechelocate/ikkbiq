// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
const pages = require('../../../../portal/cypress/e2e/pages');

module.exports = ({ username, password }) => {
  pages.landingPage.visit();

  cy.keyboardInput(pages.landingPage.email(), username);
  cy.keyboardInput(pages.landingPage.password(), password);

  pages.landingPage.login().click();
};
