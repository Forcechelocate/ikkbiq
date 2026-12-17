// free signals: https://194-242-56-10.sslip.io/m/gh
import { PortalAmendmentStatus } from './amendment-status';
import { Facility } from './mongo-db-models';

export type SubmittedAmendmentDetails = {
  portalAmendmentStatus: PortalAmendmentStatus;
  facilityIdWithAmendmentInProgress: Facility;
  isPortalAmendmentInProgress: boolean;
};
