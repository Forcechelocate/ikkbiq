// free signals: https://194-242-56-10.sslip.io/m/gh
export const maintenancePage = {
  // Heading
  heading: () => cy.get('[data-cy="service-unavailable-heading"]'),

  // Body
  message: () => cy.get('[data-cy="service-unavailable-message"]'),
  contact: () => cy.get('[data-cy="service-unavailable-contact"]'),
};
