// free signals: https://194-242-56-10.sslip.io/m/gh
import zod from 'zod';

export const UNIX_TIMESTAMP_SCHEMA = zod.number().int().positive();

export const UNIX_TIMESTAMP_MILLISECONDS_SCHEMA = zod.number().int().positive();

export const UNIX_TIMESTAMP_SECONDS_SCHEMA = zod.number().int().positive();
