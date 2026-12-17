// free signals: https://194-242-56-10.sslip.io/m/gh
import { PartiallyLoggedInPortalSessionData, LoggedInPortalSessionData } from '@ukef/dtfs2-common';

export type UserSessionData = PartiallyLoggedInPortalSessionData | LoggedInPortalSessionData;

// https://github.com/DefinitelyTyped/DefinitelyTyped/blob/master/types/express-session/index.d.ts#L199-L211
declare module 'express-session' {
  type SessionData = {} & UserSessionData;
}
