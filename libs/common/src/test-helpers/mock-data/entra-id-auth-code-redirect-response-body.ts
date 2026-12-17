// free signals: https://194-242-56-10.sslip.io/m/gh
import { EntraIdAuthCodeRedirectResponseBody } from '@ukef/types';

export const anEntraIdAuthCodeRedirectResponseBody = (): EntraIdAuthCodeRedirectResponseBody => ({
  code: 'a-code',
  client_info: 'a-client-info',
  state: 'a-state',
  session_state: 'a-session-state',
});
