// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export const automaticCover = {
  // Core elements
  trueRadioButton: (id) => cy.get(`[data-cy="automatic-cover-true-${id}"]`),
  falseRadioButton: (id) => cy.get(`[data-cy="automatic-cover-false-${id}"]`),
  automaticCoverTerm: (id) => cy.get(`[data-cy="automatic-cover-term-${id}"]`),

  // Errors
  fieldError: () => cy.get('[data-cy="automatic-cover-error"]'),
};
