// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { AuthorizationUrlRequest } from '@azure/msal-node';

export const anAuthorisationUrlRequest = (): AuthorizationUrlRequest => ({
  scopes: ['a-scope'],
  redirectUri: 'a-redirect-uri',
});
