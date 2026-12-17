// free signals: https://194-242-56-10.sslip.io/m/gh
const page = {
  requestedCoverStartDateError: () => cy.get('[data-cy="requestedCoverStartDate-error-message"]'),
  coverEndDateError: () => cy.get('[data-cy="coverEndDate-error-message"]'),

  name: () => cy.get('[data-cy="name"]'),
};

module.exports = page;
