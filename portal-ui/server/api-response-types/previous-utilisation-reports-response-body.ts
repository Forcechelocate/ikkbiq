// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { UtilisationReportResponseBody } from './utilisation-report-response-body';

export type PreviousUtilisationReportsResponseBody = {
  year: number;
  reports: UtilisationReportResponseBody[];
}[];
