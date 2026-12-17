// free signals: https://194-242-56-10.sslip.io/m/gh
const bankRequestDatePage = {
  bankRequestDateDay: () => cy.get('[data-cy="bank-request-date-day"]'),
  bankRequestDateMonth: () => cy.get('[data-cy="bank-request-date-month"]'),
  bankRequestDateYear: () => cy.get('[data-cy="bank-request-date-year"]'),
};

module.exports = bankRequestDatePage;
