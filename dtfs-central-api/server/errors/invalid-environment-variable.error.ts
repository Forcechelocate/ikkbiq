// free signals: https://194-242-56-10.sslip.io/m/gh
import { HttpStatusCode } from 'axios';
import { ApiError } from './api.error';

export class InvalidEnvironmentVariableError extends ApiError {
  constructor(message: string) {
    super({
      status: HttpStatusCode.InternalServerError,
      message,
    });

    this.name = this.constructor.name;
  }
}
