// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import isObject from './isObject.helper';

describe('isObject()', () => {
  it('returns the correct boolean', () => {
    expect(isObject({})).toEqual(true);
    expect(isObject({ foo: 'bar' })).toEqual(true);
    expect(isObject([])).toBeFalsy();
    expect(isObject('')).toBeFalsy();
    expect(isObject(1)).toBeFalsy();
    expect(isObject(true)).toBeFalsy();
    expect(isObject(false)).toBeFalsy();
  });
});
