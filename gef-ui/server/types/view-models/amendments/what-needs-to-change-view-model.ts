// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { FacilityType } from '@ukef/dtfs2-common';
import { ViewModelErrors } from '../view-model-errors';

export type WhatNeedsToChangeViewModel = {
  changeFacilityValue?: boolean;
  changeCoverEndDate?: boolean;
  exporterName: string;
  facilityType: FacilityType;
  previousPage: string;
  cancelUrl: string;
  amendmentFormEmail: string;
  canMakerCancelAmendment: boolean;
  errors?: ViewModelErrors | null;
};
