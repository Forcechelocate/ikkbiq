// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
const page = {
  visit: () => cy.visit('/dashboard'),
  createNewSubmission: () => cy.get('[data-cy="CreateNewSubmission"]'),
  mandatoryCriteriaYes: () => cy.get('[data-cy="mandatory-criteria-yes"]'),
};

module.exports = page;
