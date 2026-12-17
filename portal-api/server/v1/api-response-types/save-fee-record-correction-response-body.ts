// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { ReportPeriod } from '@ukef/dtfs2-common';

export type SaveFeeRecordCorrectionResponseBody = {
  sentToEmails: string[];
  reportPeriod: ReportPeriod;
};
