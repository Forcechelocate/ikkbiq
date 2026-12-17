// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const buyerPartyPage = {
  urnInput: (index) => cy.get(`[data-cy="urn-input-${index}"]`),
  urnError: (index) => cy.get(`[data-cy="partyUrn--inline-error-${index}"]`),
  heading: () => cy.get('[data-cy="edit-heading"]'),
  saveButton: () => cy.get('[data-cy="save-button"]'),
  closeLink: () => cy.get('[data-cy="close-link"]'),
  uniqueRef: () => cy.get('[data-cy="bond-issuer-unique-ref"]'),
};

module.exports = buyerPartyPage;
