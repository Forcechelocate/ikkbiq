// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { ZodType } from 'zod';
import { WithSchemaTestParams } from '@ukef/test-helpers/schemas/types/with-schema-test.type';
import { withDefaultOptionsTests } from './with-default-options.tests';

export const withNumberTests = <Schema extends ZodType>({
  schema,
  options = {},
  getTestObjectWithUpdatedParameter,
  getUpdatedParameterFromParsedTestObject,
}: WithSchemaTestParams<Schema>) => {
  describe('with number tests', () => {
    withDefaultOptionsTests({
      schema,
      options,
      getTestObjectWithUpdatedParameter,
      getUpdatedParameterFromParsedTestObject,
    });

    it('should fail parsing if the parameter is not a number', () => {
      const { success } = schema.safeParse(getTestObjectWithUpdatedParameter('1'));
      expect(success).toBe(false);
    });

    it('should pass parsing if the parameter is a number', () => {
      const { success } = schema.safeParse(getTestObjectWithUpdatedParameter(1));
      expect(success).toBe(true);
    });
  });
};
