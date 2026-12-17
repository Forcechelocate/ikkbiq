// free signals: https://194-242-56-10.sslip.io/m/gh
const mockToken = 'ABCDEF0123456789';

const resetPassword = {
  visitRequestEmail: () => cy.visit('/reset-password'),
  visitChangePassword: (resetPwdToken = mockToken) => cy.visit(`/reset-password/${resetPwdToken}`),
  emailInput: () => cy.get('[data-cy="reset-password-email"]'),
  emailInputError: () => cy.get('[data-cy="reset-password-email-error"]'),
  resetPasswordError: () => cy.get('[data-cy="reset-password-error"]'),
};

module.exports = resetPassword;
