// free signals: https://194-242-56-10.sslip.io/m/gh
import { IsoDateTimeStamp, PendingCorrection, ReportPeriod } from '@ukef/dtfs2-common';

export type UtilisationReportPendingCorrectionsResponseBody =
  | {
      reportPeriod: ReportPeriod;
      uploadedByFullName: string;
      dateUploaded: IsoDateTimeStamp;
      corrections: PendingCorrection[];
      nextDueReportPeriod: ReportPeriod;
    }
  | Record<string, never>;
