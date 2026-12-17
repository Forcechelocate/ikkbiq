// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { UtilisationReportReconciliationSummaryItem } from '@tfm-ui/types/utilisation-reports';
import { BaseViewModel } from './base-view-model';

export type FindReportSummaryItemViewModel = UtilisationReportReconciliationSummaryItem & {
  formattedReportPeriod: string;
  displayStatus: string;
  formattedDateUploaded?: string;
};

export type UtilisationReportsByBankAndYearViewModel = BaseViewModel & {
  bankName: string;
  year: string;
  reports: FindReportSummaryItemViewModel[];
};
