// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { CurrencyAndAmount } from '@ukef/dtfs2-common';

export type FeeRecord = {
  id: number;
  facilityId: string;
  exporter: string;
  reportedFees: CurrencyAndAmount;
  reportedPayments: CurrencyAndAmount;
};
