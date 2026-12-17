// free signals: https://194-242-56-10.sslip.io/m/gh
import { FacilityType, SummaryListRow } from '@ukef/dtfs2-common';

export type CheckYourAnswersViewModel = {
  exporterName: string;
  facilityType: FacilityType;
  previousPage: string;
  cancelUrl: string;
  amendmentSummaryListParams: {
    amendmentRows: SummaryListRow[];
    eligibilityRows: SummaryListRow[];
    effectiveDateRows: SummaryListRow[];
  };
};
