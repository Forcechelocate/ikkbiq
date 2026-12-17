// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { withTfmSessionUserSchemaTests } from '@ukef/test-helpers/schemas';
import { TFM_SESSION_USER_SCHEMA } from './tfm-session-user.schema';

describe('TFM_SESSION_USER_SCHEMA', () => {
  withTfmSessionUserSchemaTests({
    schema: TFM_SESSION_USER_SCHEMA,
    getTestObjectWithUpdatedParameter: (newValue: unknown) => newValue,
    getUpdatedParameterFromParsedTestObject: (data) => data,
  });
});
