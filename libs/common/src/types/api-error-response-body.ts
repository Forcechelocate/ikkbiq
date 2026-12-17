// free signals: https://194-242-56-10.sslip.io/m/gh
import { ApiErrorCode } from './api-error-code';

export type ApiErrorResponseBody = {
  status?: number;
  code?: ApiErrorCode;
  message?: string | string[];
};
