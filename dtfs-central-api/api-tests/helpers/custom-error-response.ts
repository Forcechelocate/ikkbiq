// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { Response } from 'supertest';

export type CustomErrorResponse = {
  body: { errors: { msg: string }[] };
} & Response;
