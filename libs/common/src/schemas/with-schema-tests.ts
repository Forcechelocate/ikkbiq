// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { ZodType } from 'zod';

type SchemaTestCases = { aTestCase: () => any; description: string }[];

/**
 * @deprecated Use withSchemaValidationTests instead
 *
 * This is a reusable test to allow for complete testing of zod schemas
 * It can be used on it's own, or built into further test helpers
 */
export const withSchemaTests = ({
  schema,
  failureTestCases,
  successTestCases,
}: {
  schema: ZodType;
  failureTestCases: SchemaTestCases;
  successTestCases: SchemaTestCases;
}) => {
  it.each(failureTestCases)('should fail parsing if $description', ({ aTestCase }) => {
    const { success } = schema.safeParse(aTestCase());
    expect(success).toBe(false);
  });

  it.each(successTestCases)('should pass parsing if $description', ({ aTestCase }) => {
    const { success } = schema.safeParse(aTestCase());
    expect(success).toBe(true);
  });
};
