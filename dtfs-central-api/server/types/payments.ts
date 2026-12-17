// free signals: https://194-242-56-10.sslip.io/m/gh
import { CurrencyAndAmount } from '@ukef/dtfs2-common';

export type Payment = CurrencyAndAmount & {
  id: number;
  dateReceived: Date;
  reference?: string;
};
