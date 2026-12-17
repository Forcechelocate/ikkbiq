// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { FacilityType } from '@ukef/dtfs2-common';
import { ViewModelErrors } from '../view-model-errors';

export type DoYouHaveAFacilityEndDateViewModel = {
  exporterName: string;
  facilityType: FacilityType;
  previousPage: string;
  cancelUrl: string;
  errors?: ViewModelErrors | null;
  canMakerCancelAmendment: boolean;
  isUsingFacilityEndDate?: string;
};
