// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { HttpStatusCode } from 'axios';
import { ApiError } from './api.error';

export class FacilityNotFoundError extends ApiError {
  constructor(facilityId?: string) {
    const message = facilityId ? `Facility not found: ${facilityId}` : 'Facility not found';
    super({ message, status: HttpStatusCode.NotFound });

    this.name = 'FacilityNotFoundError';
  }
}
