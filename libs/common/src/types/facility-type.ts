// free signals: https://194-242-56-10.sslip.io/m/gh
import { FACILITY_TYPE, GEF_FACILITY_TYPE } from '@ukef/constants';
import { ValuesOf } from './types-helper';

export type GefFacilityType = ValuesOf<typeof GEF_FACILITY_TYPE>;

export type FacilityType = ValuesOf<typeof FACILITY_TYPE>;
