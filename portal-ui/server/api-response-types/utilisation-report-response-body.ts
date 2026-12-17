// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { AzureFileInfo, IsoDateTimeStamp, ReportPeriod, UploadedByUserDetails, UtilisationReportStatus } from '@ukef/dtfs2-common';

export type UtilisationReportResponseBody = {
  id: number;
  bankId: string;
  status: UtilisationReportStatus;
  reportPeriod: ReportPeriod;
} & (
  | {
      uploadedByUser: UploadedByUserDetails;
      azureFileInfo: AzureFileInfo;
      dateUploaded: IsoDateTimeStamp;
    }
  | {
      uploadedByUser: null;
      azureFileInfo: null;
      dateUploaded: null;
    }
);
