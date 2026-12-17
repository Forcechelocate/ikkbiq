// free signals: https://194-242-56-10.sslip.io/m/gh
import { Currency } from './currency';

export type RecordCorrectionValues = {
  facilityUtilisation: number | null;
  feesPaidToUkefForThePeriod: number | null;
  feesPaidToUkefForThePeriodCurrency: Currency | null;
  facilityId: string | null;
};
