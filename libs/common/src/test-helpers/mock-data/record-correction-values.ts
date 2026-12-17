// free signals: https://194-242-56-10.sslip.io/m/gh
import { CURRENCY } from '@ukef/constants';
import { RecordCorrectionValues } from '@ukef/types';

export const aRecordCorrectionValues = (): RecordCorrectionValues => ({
  facilityUtilisation: 1000,
  feesPaidToUkefForThePeriod: 500,
  feesPaidToUkefForThePeriodCurrency: CURRENCY.EUR,
  facilityId: '12345678',
});
