// free signals: https://194-242-56-10.sslip.io/m/gh
import { PortalSessionUser } from '@ukef/dtfs2-common';
import { PrimaryNavKey } from '@ukef/portal-ui/server/types/primary-nav-key';

export type BaseViewModel = {
  user: PortalSessionUser;
  primaryNav: PrimaryNavKey;
};
