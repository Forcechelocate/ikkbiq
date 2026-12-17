// free signals: https://194-242-56-10.sslip.io/m/gh
const indemnifierPage = {
  urnInput: () => cy.get('[data-cy="urn-input"]'),
  heading: () => cy.get('[data-cy="edit-heading"]'),
  urnError: () => cy.get('[data-cy="partyUrn--inline-error"]'),
  saveButton: () => cy.get('[data-cy="save-button"]'),
  closeLink: () => cy.get('[data-cy="close-link"]'),
  uniqueRef: () => cy.get('[data-cy="indemnifier-unique-ref"]'),
};

module.exports = indemnifierPage;
