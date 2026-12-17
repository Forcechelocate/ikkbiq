// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { getNowAsEpoch } from './date';

describe('helpers - date', () => {
  describe('getNowAsEpoch', () => {
    const now = 1702900314000;

    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterAll(() => {
      jest.useRealTimers();
    });

    it('gets the current date as a 13 digit epoch timestamp', () => {
      // Arrange
      jest.setSystemTime(new Date(now));

      // Act
      const nowAsEpoch = getNowAsEpoch();

      // Assert
      expect(nowAsEpoch).toEqual(now);
      expect(nowAsEpoch.toString().length).toEqual(13);
    });
  });
});
