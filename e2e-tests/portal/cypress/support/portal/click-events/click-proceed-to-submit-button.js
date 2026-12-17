// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { contract } from '../../../e2e/pages';

/**
 * clickProceedToSubmitButton
 * Click the proceed to submit button.
 */
export const clickProceedToSubmitButton = () => {
  contract.proceedToSubmit().click();
};
