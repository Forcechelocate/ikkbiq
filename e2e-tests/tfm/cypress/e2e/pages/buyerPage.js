// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const buyerPartyPage = {
  urnInput: () => cy.get('[data-cy="urn-input"]'),
  urnError: () => cy.get('[data-cy="partyUrn--inline-error"]'),
  heading: () => cy.get('[data-cy="edit-heading"]'),
  saveButton: () => cy.get('[data-cy="save-button"]'),
  closeLink: () => cy.get('[data-cy="close-link"]'),
  uniqueRef: () => cy.get('[data-cy="buyer-unique-ref"]'),
};

module.exports = buyerPartyPage;
