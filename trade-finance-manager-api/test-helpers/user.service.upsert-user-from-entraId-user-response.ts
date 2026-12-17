// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { aTfmUser } from '@ukef/dtfs2-common/mock-data-backend';
import { UpsertTfmUserFromEntraIdUserResponse } from '../server/v1/services/user.service';

export const userServiceMockResponses = {
  anUpsertTfmUserFromEntraIdUserResponse: (): UpsertTfmUserFromEntraIdUserResponse => aTfmUser(),
} as const;
