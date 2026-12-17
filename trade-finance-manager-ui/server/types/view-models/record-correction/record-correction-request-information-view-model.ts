// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { BaseViewModel } from '@tfm-ui/types/view-models/base-view-model';

export type RecordCorrectionRequestInformationViewModel = BaseViewModel & {
  bank: { name: string };
  formattedReportPeriod: string;
  reportId: string;
  feeRecordId: string;
  facilityId: string;
  exporter: string;
  reasonForRecordCorrection: string;
  additionalInfo: string;
  contactEmailAddresses: string[];
  cancelLinkHref: string;
};
