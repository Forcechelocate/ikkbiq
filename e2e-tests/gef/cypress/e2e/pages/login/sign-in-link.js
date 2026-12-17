// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export const signInLink = {
  visit: ({ token, userId }, { failOnStatusCode = true } = {}) => cy.visit(`/login/sign-in-link?t=${token}&u=${userId}`, { failOnStatusCode }),
  shouldDisplayProblemWithServiceError: () => cy.get('[data-cy="problem-with-service-heading"]').should('exist'),
};
