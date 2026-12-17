// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import zod from 'zod';
import { TEAM_IDS } from '@ukef/constants';
import { TeamId } from '@ukef/types';

/**
 * The schema for TFM teams that control role based access control (RBAC) in TFM
 */
export const TfmTeamSchema = zod.enum(Object.values(TEAM_IDS) as [TeamId, ...TeamId[]]);
