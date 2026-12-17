// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { ViewModelErrors } from './view-model-errors';

export type FacilityEndDateViewModel = {
  dealId: string;
  facilityId: string;
  facilityEndDate?: { day: string; month: string; year: string };
  previousPage: string;
  status?: string;
  errors?: ViewModelErrors | null;
};
