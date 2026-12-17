// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import zod from 'zod';
import { parseISO } from 'date-fns';
import { REGEX } from '@ukef/constants';
import { IsoDateTimeStamp } from '@ukef/types';

/**
 * Accepts both basic (+0100) and extended (+01:00) timezone offsets.
 * Basic offsets are normalised before validation because Zod 4 only accepts extended offsets.
 */
export const ISO_DATE_TIME_STAMP_TO_DATE_SCHEMA = zod
  .string()
  .transform((value) => value.replace(REGEX.ISO_BASIC_TIMEZONE_OFFSET, '$1:$2'))
  .pipe(zod.iso.datetime({ offset: true }))
  .transform((isoTimestamp: IsoDateTimeStamp) => parseISO(isoTimestamp));
