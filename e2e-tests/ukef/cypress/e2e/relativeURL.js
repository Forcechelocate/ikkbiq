// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const base = Cypress.config('baseUrl');

module.exports = (relativeUrl) => `${base}${relativeUrl}`;
