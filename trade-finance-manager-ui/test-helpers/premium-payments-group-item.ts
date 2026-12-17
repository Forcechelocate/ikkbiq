// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { CURRENCY, FEE_RECORD_STATUS } from '@ukef/dtfs2-common';
import { PremiumPaymentsGroup } from '../server/api-response-types';
import { aFeeRecord } from './fee-record';

export const aPremiumPaymentsGroup = (): PremiumPaymentsGroup => ({
  feeRecords: [aFeeRecord()],
  totalReportedPayments: {
    currency: CURRENCY.GBP,
    amount: 100,
  },
  paymentsReceived: null,
  totalPaymentsReceived: null,
  status: FEE_RECORD_STATUS.TO_DO,
});
