// free signals: https://194-242-56-10.sslip.io/m/gh
/**
 * Mock data loader:
 * 1. Clears all the collections
 * 2. Inserts mocked data for e2e tests
 */
export const loadData = (command) => cy.task('runLoadData', command);
