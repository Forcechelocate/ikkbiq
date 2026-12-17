// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { ViewModelErrors } from '../view-model-errors';

export type ConfirmAmendmentSubmissionViewModel = {
  exporterName: string;
  dealId: string;
  facilityId: string;
  amendmentId: string;
  previousPage: string;
  errors?: ViewModelErrors | null;
};
