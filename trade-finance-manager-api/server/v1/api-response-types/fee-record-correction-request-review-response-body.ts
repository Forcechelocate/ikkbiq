// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { RecordCorrectionReason, ReportPeriod, SessionBank } from '@ukef/dtfs2-common';

export type FeeRecordCorrectionRequestReviewResponseBody = {
  bank: SessionBank;
  reportPeriod: ReportPeriod;
  correctionRequestDetails: {
    facilityId: string;
    exporter: string;
    reasons: RecordCorrectionReason[];
    additionalInfo: string;
    contactEmailAddresses: string[];
  };
};
