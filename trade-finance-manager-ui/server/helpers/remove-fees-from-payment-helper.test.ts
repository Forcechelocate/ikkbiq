// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { extractTotalSelectableFeeRecordsFromRequestBody } from './remove-fees-from-payment-helper';

describe('remove fees from payment helper', () => {
  describe('extractTotalSelectableFeeRecordsFromRequestBody', () => {
    it('should extract totalSelectableFeeRecords when present', () => {
      const requestBody = {
        totalSelectableFeeRecords: '7',
      };

      const result = extractTotalSelectableFeeRecordsFromRequestBody(requestBody);

      expect(result).toEqual(7);
    });

    it('should return undefined for totalSelectableFeeRecords when not present', () => {
      const requestBody = {};

      const result = extractTotalSelectableFeeRecordsFromRequestBody(requestBody);

      expect(result).toBeUndefined();
    });
  });
});
