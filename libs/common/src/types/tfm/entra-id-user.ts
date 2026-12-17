// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { z } from 'zod';
import { ENTRA_ID_USER_SCHEMA } from '@ukef/schemas';

/**
 * Entra ID User during SSO login
 * @see ENTRA_ID_USER_SCHEMA for documentation
 */
export type EntraIdUser = z.infer<typeof ENTRA_ID_USER_SCHEMA>;
