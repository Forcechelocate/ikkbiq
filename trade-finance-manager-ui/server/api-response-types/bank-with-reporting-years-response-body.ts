// free signals: https://194-242-56-10.sslip.io/m/gh
import { Bank } from '@tfm-ui/types/banks';

export type BankWithReportingYearsResponseBody = Bank & {
  reportingYears: number[];
};
