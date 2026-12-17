// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import './amendments';
import './facilities';
import './deals';
import './click-events';
import './utilisation-report';
import { login } from './logIn';

Cypress.Commands.add('login', login);
