// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import errorHref from './errorHref';

describe('errorHref', () => {
  it('should return a html id selector', () => {
    expect(errorHref('test')).toEqual('#test');
  });
});
