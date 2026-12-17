// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { withAuditDatabaseRecordSchemaTests } from '@ukef/test-helpers/schemas';
import { AUDIT_DATABASE_RECORD_SCHEMA } from './audit-database-record.schema';

describe('AUDIT_DATABASE_RECORD_SCHEMA', () => {
  withAuditDatabaseRecordSchemaTests({
    schema: AUDIT_DATABASE_RECORD_SCHEMA,
    getTestObjectWithUpdatedParameter: (newValue) => newValue,
    getUpdatedParameterFromParsedTestObject: (data) => data,
  });
});
