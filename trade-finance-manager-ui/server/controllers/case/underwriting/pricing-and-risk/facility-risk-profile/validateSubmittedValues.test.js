// free signals: https://194-242-56-10.sslip.io/m/gh
import { generateValidationErrors } from '@tfm-ui/helpers/validation';
import validateSubmittedValues from './validateSubmittedValues';

describe('POST underwriting - pricing and risk - facility risk profile - validate submitted values', () => {
  describe('when `riskProfile` is not provided', () => {
    it('should return validationErrors', () => {
      const result = validateSubmittedValues({
        riskProfile: '',
      });

      const expected = generateValidationErrors('riskProfile', 'Select a risk profile', 1, {});

      expect(result).toEqual(expected);
    });
  });
});
