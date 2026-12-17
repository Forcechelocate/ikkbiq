// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { withSchemaValidationTests } from '@ukef/test-helpers/schemas';
import { GetAuthCodeUrlRequest } from '@ukef/types';
import { GET_AUTH_CODE_REQUEST_SCHEMA } from './get-auth-code-request.schema';

describe('GET_AUTH_CODE_REQUEST_SCHEMA', () => {
  withSchemaValidationTests({
    schema: GET_AUTH_CODE_REQUEST_SCHEMA,
    aValidPayload,
    testCases: [
      {
        parameterPath: 'successRedirect',
        type: 'string',
      },
    ],
  });

  function aValidPayload(): GetAuthCodeUrlRequest {
    return {
      successRedirect: 'a-success-redirect',
    };
  }
});
