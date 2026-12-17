// free signals: https://194-242-56-10.sslip.io/m/gh
const { tfmPages } = require('../../../../tfm/cypress/e2e/pages');

module.exports = (opts) => {
  const { username, password } = opts;

  cy.keyboardInput(tfmPages.landingPage.email(), username);
  cy.keyboardInput(tfmPages.landingPage.password(), password);

  cy.clickSubmitButton();
};
