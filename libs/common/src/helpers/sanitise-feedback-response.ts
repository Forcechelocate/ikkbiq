// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { AnyObject } from '@ukef/types';
import { sanitiseValue } from './sanitise-value';

/**
 * Sanitises a feedback response object by recursively sanitising all values.
 * @param {AnyObject} body - The feedback response object to sanitise.
 * @returns {AnyObject} - The sanitised feedback response object.
 */
export const sanitiseFeedbackResponse = (body: AnyObject): AnyObject => {
  const obj: AnyObject = {};

  for (const [key, value] of Object.entries(body)) {
    obj[key] = sanitiseValue(value);
  }

  return obj;
};
