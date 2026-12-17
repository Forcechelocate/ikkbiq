// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { TestCase } from '@ukef/test-helpers/schemas/test-cases';

/**
 * Test cases with the path parameter, used to create the getTestObjectWithUpdatedParameter function
 */
export type TestCaseWithPathParameter = {
  parameterPath: string;
} & TestCase;
