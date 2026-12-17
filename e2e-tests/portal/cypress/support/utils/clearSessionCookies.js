// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
/**
 * clearSessionCookies
 * Reset session
 */
const clearSessionCookies = () => {
  cy.clearCookie('dtfs-session');
  cy.clearCookie('_csrf');
  cy.getCookies().should('be.empty');
};

module.exports = clearSessionCookies;
