// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { CURRENCY } from '@ukef/dtfs2-common';
import { Payment } from '../server/v1/api-response-types';

export const aPayment = (): Payment => ({
  id: 1,
  currency: CURRENCY.GBP,
  amount: 100,
  dateReceived: '2024-01-01T00:00:00.000',
  reference: 'A payment reference',
});
