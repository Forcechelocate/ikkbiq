// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
/**
 * IANA timezone type
 * Note - If needing a more restrictive type, we should look to internalise the
 * return from Intl.supportedValuesOf('timeZone')
 * {@link https://www.iana.org/time-zones}
 */
export type DateIanaTimezone = string;
