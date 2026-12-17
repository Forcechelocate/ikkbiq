// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { Response } from 'supertest';
import { ApiErrorResponseBody } from '@ukef/types';

export type ErrorResponse = {
  body: ApiErrorResponseBody;
} & Response;
