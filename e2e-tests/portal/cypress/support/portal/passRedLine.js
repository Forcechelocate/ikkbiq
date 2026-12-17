// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
const pages = require('../../e2e/pages');

module.exports = (opts) => {
  cy.createBSSSubmission(opts);

  pages.beforeYouStart.true().click();
  cy.clickSubmitButton();
};
