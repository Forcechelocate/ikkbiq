// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
module.exports = ({ username, newSignInToken }) => cy.task('overridePortalUserSignInTokenWithValidTokenByUsername', { username, newSignInToken });
