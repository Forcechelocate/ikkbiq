// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { withObjectIdOrObjectIdStringSchemaTests, withObjectIdSchemaTests, withObjectIdStringSchemaTests } from '@ukef/test-helpers/schemas';
import { OBJECT_ID_SCHEMA, OBJECT_ID_OR_OBJECT_ID_STRING_SCHEMA, OBJECT_ID_STRING_SCHEMA } from './object-id.schema';

describe('OBJECT_ID_SCHEMA', () => {
  withObjectIdSchemaTests({
    schema: OBJECT_ID_SCHEMA,
    getTestObjectWithUpdatedParameter: (newValue) => newValue,
    getUpdatedParameterFromParsedTestObject: (data) => data,
  });
});

describe('OBJECT_ID_STRING_SCHEMA', () => {
  withObjectIdStringSchemaTests({
    schema: OBJECT_ID_STRING_SCHEMA,
    getTestObjectWithUpdatedParameter: (newValue) => newValue,
    getUpdatedParameterFromParsedTestObject: (data) => data,
  });
});

describe('OBJECT_ID_OR_OBJECT_ID_STRING_SCHEMA', () => {
  withObjectIdOrObjectIdStringSchemaTests({
    schema: OBJECT_ID_OR_OBJECT_ID_STRING_SCHEMA,
    getTestObjectWithUpdatedParameter: (newValue) => newValue,
    getUpdatedParameterFromParsedTestObject: (data) => data,
  });
});
