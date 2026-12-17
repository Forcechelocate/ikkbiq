// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const reasonForCancellingPage = {
  reasonForCancellingTextBox: () => cy.get('[data-cy="reason-for-cancelling-text-box"]'),
  reasonForCancellingError: () => cy.get('[data-cy="reason-for-cancelling-inline-error"]'),
};

module.exports = reasonForCancellingPage;
