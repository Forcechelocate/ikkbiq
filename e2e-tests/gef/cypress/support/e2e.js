// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import 'cypress-file-upload';
import './commands';

// Mitigates test fails due to js errors (third-party js)
Cypress.on('uncaught:exception', () => false);
