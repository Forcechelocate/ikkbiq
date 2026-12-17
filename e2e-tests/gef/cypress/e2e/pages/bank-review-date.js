// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export const bankReviewDate = {
  bankReviewDateError: () => cy.get('[data-cy="bank-review-date-inline-error"]'),
  bankReviewDateDay: () => cy.get('[data-cy="bank-review-date-day"]'),
  bankReviewDateMonth: () => cy.get('[data-cy="bank-review-date-month"]'),
  bankReviewDateYear: () => cy.get('[data-cy="bank-review-date-year"]'),
  bankReviewDateDetails: () => cy.get('[data-cy="bank-review-date-details"]'),
};
