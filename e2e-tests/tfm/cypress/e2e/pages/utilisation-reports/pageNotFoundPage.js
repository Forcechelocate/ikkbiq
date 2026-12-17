// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export const pageNotFoundPage = {
  reason: () => cy.get(`[data-cy="reason"]`),
  returnToPremiumPaymentsButton: () => cy.get(`[data-cy="return-to-premium-payments-button"]`),
};
