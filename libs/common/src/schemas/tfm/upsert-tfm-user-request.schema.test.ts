// free signals: https://194-242-56-10.sslip.io/m/gh
import { withUpsertTfmUserRequestSchemaTests } from '@ukef/test-helpers/schemas';
import { UPSERT_TFM_USER_REQUEST_SCHEMA } from './upsert-tfm-user-request.schema';

describe('UPSERT_TFM_USER_REQUEST_SCHEMA', () => {
  withUpsertTfmUserRequestSchemaTests({
    schema: UPSERT_TFM_USER_REQUEST_SCHEMA,
    getTestObjectWithUpdatedParameter: (newValue) => newValue,
    getUpdatedParameterFromParsedTestObject: (data) => data,
  });
});
