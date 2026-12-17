// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { HttpStatusCode } from 'axios';
import { UserSessionError } from './user-session.error';

export class UserSessionNotDefinedError extends UserSessionError {
  constructor() {
    super({
      status: HttpStatusCode.Unauthorized,
      message: 'Expected session.user to be defined',
    });

    this.name = this.constructor.name;
  }
}
