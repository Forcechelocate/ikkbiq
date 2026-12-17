// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import dotenv from 'dotenv';
import { TIMEZONE } from '@ukef/constants/timezone';

dotenv.config({ quiet: true });

const { TZ } = process.env;

/**
 * The timezone to use for the application.
 * It defaults to TIMEZONE.DEFAULT if the TZ environment variable is not set.
 */
export const timezone = TZ ?? TIMEZONE.DEFAULT;
