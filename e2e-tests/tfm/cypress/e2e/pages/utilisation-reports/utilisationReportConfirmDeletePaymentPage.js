// free signals: https://194-242-56-10.sslip.io/m/gh
const utilisationReportConfirmDeletePaymentPage = {
  noRadio: () => cy.get('input[type=radio][value="no"]'),
  yesRadio: () => cy.get('input[type=radio][value="yes"]'),
  continueButton: () => cy.get('button:contains("Continue")'),
};

module.exports = { utilisationReportConfirmDeletePaymentPage };
