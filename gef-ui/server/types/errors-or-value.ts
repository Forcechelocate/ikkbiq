// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { ValidationError } from './validation-error';

export type ErrorsOrValue<T> =
  | {
      value: T;
    }
  | {
      errors: ValidationError[];
    };
