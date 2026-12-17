// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export const submitToUkef = {
  mainText: () => cy.get('[data-cy="main-text"]'),
  confirmSubmission: () => cy.get('[data-cy="confirm-submit-ukef"]'),
  confirmSubmissionCheckbox: () => cy.get('[data-cy="confirm-submit-ukef-checkbox"]'),
};
