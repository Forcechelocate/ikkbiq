// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { contract } from '../../../e2e/pages';

/**
 * clickProceedToReviewButton
 * Click the proceed to review button.
 */
export const clickProceedToReviewButton = () => {
  contract.proceedToReview().click();
};
