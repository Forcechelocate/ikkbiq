// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { continueButton } from '../../../e2e/partials';

/**
 * clickContinueButton
 * Click the continue button.
 */
export const clickContinueButton = () => {
  cy.document().its('readyState').should('eq', 'complete');
  continueButton().click();
};
