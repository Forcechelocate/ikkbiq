// free signals: https://194-242-56-10.sslip.io/m/gh
const pages = require('../../e2e/pages');

module.exports = (opts) => {
  const { deal, newName } = opts;

  pages.contract.visit(deal);
  pages.contract.editDealName().click();

  cy.keyboardInput(pages.editDealName.additionalRefName(), `{selectall}{backspace}${newName}`);

  cy.clickSubmitButton();
};
