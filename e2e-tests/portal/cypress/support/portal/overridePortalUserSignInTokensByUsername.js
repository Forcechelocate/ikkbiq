// free signals: https://194-242-56-10.sslip.io/m/gh
module.exports = ({ username, newSignInTokens }) => cy.task('overridePortalUserSignInTokensByUsername', { username, newSignInTokens });
