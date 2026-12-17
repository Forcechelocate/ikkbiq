// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { CurrencyAndAmount, IsoDateTimeStamp } from '@ukef/dtfs2-common';

export type Payment = CurrencyAndAmount & {
  id: number;
  dateReceived: IsoDateTimeStamp;
  reference?: string;
};
