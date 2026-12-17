// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { ZodType } from 'zod';
import { DefaultOptions } from '@ukef/test-helpers/schemas/primitive-types-tests/with-default-options.tests';

export type WithSchemaTestParams<Schema extends ZodType, SchemaTestOptions = false> = {
  schema: Schema;
  getTestObjectWithUpdatedParameter: (newValue: unknown) => unknown;
  getUpdatedParameterFromParsedTestObject: (parsedTestObject: unknown) => unknown;
} & (SchemaTestOptions extends false ? { options?: Partial<DefaultOptions> } : { options: SchemaTestOptions & Partial<DefaultOptions> });
