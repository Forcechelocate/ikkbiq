// free signals: https://194-242-56-10.sslip.io/m/gh
import { z } from 'zod';
import { TFM_SESSION_USER_SCHEMA } from '@ukef/schemas';

export type TfmSessionUser = z.infer<typeof TFM_SESSION_USER_SCHEMA>;
