// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
const { landingPage } = require('../../../e2e/pages/landingPage');

module.exports = ({ username, password }) => {
  landingPage.visit();

  cy.keyboardInput(landingPage.email(), username);
  cy.keyboardInput(landingPage.password(), password);

  landingPage.login().click();
};
