// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
/**
 * Set the user's `signInOTPSendCount` via a Cypress task.
 * Usage: cy.overridePortalUserSignInOTPSendCount({ username, count })
 */
module.exports = ({ username, count }) => cy.task('overridePortalUserSignInOTPSendCount', { username, count });
