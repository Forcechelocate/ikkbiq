// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { CreateTfmUserRequest } from '@ukef/types';

export const aCreateTfmUserRequest = (): CreateTfmUserRequest => ({
  azureOid: 'an-azure-oid',
  email: 'an-email',
  username: 'a-username',
  teams: ['BUSINESS_SUPPORT'],
  timezone: 'Europe/London',
  firstName: 'a-first-name',
  lastName: 'a-last-name',
});
