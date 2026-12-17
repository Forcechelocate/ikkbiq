// free signals: https://194-242-56-10.sslip.io/m/gh
export const submitToUkefConfirmation = {
  confirmation: () => cy.get('[data-cy="ukef-submission-confirmation"]'),
  confirmationPanelTitle: () => cy.get('[data-cy="submit-confirmation-title"]'),
  confirmationFacilitiesPanelTitle: () => cy.get('[data-cy="submit-facilities-confirmation-title"]'),
  confirmationText: () => cy.get('[data-cy="confirmation-text"]'),
  dashboardLink: () => cy.get('[data-cy="dashboard-link"]'),
};
