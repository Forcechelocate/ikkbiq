// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import zod from 'zod';
import { Prettify } from './types-helper';
import { AnyObject } from './any-object';

type BaseIsVerifiedPayloadParams = {
  payload: AnyObject;
};
export type IsVerifiedPayloadByZodParams = Prettify<BaseIsVerifiedPayloadParams & { template: zod.ZodType }>;

export type IsVerifiedPayloadByTypeParams = Prettify<BaseIsVerifiedPayloadParams & { template: Record<string, string> }>;

export type IsVerifiedPayloadParams = IsVerifiedPayloadByZodParams | IsVerifiedPayloadByTypeParams;
