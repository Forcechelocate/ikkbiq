// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { DayMonthYearInput, FacilityType } from '@ukef/dtfs2-common';
import { ViewModelErrors } from '../view-model-errors';

export type BankReviewDateViewModel = {
  exporterName: string;
  facilityType: FacilityType;
  previousPage: string;
  cancelUrl: string;
  errors?: ViewModelErrors | null;
  canMakerCancelAmendment: boolean;
  bankReviewDate?: DayMonthYearInput | null;
};
