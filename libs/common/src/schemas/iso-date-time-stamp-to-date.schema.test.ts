// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { withIsoDateTimeStampToDateSchemaTests } from '@ukef/test-helpers/schemas/transformation-tests';
import { ISO_DATE_TIME_STAMP_TO_DATE_SCHEMA } from './iso-date-time-stamp-to-date.schema';

describe('ISO_DATE_TIME_STAMP_TO_DATE_SCHEMA', () => {
  withIsoDateTimeStampToDateSchemaTests({
    schema: ISO_DATE_TIME_STAMP_TO_DATE_SCHEMA,
    getTestObjectWithUpdatedParameter: (newValue: unknown) => newValue,
    getUpdatedParameterFromParsedTestObject: (parsedTestObject) => parsedTestObject,
  });
});
