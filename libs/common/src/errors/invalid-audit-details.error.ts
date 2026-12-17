// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { API_ERROR_CODE } from '@ukef/constants';
import { ApiError } from './api.error';

export class InvalidAuditDetailsError extends ApiError {
  constructor(message: string) {
    super({
      status: 400,
      message,
      code: API_ERROR_CODE.INVALID_AUDIT_DETAILS,
    });

    this.name = this.constructor.name;
  }
}
