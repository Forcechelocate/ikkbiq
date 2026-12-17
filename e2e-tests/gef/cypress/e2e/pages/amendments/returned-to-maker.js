// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
const returnedToMaker = {
  returnedToMakerConfirmationPanel: () => cy.get('[data-cy="returned-to-maker-confirmation-panel"'),
  whatHappensNextHeading: () => cy.get('[data-cy="heading"]'),
  whatHappensNextText: () => cy.get('[data-cy="what-happens-next-text"]'),
};

module.exports = returnedToMaker;
