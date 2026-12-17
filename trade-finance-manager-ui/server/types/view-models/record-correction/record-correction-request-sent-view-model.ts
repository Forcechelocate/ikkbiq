// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { BaseViewModel } from '@tfm-ui/types/view-models/base-view-model';

export type RecordCorrectionRequestSentViewModel = BaseViewModel & {
  bank: { name: string };
  formattedReportPeriod: string;
  reportId: string;
  requestedByUserEmail: string;
  emailsWithoutRequestedByUserEmail: string[];
};
