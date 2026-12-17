// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const mapGefUkefFacilityType = require('./mapGefUkefFacilityType');

describe('mapGefUkefFacilityType', () => {
  it('should should return lowercase string', () => {
    const result = mapGefUkefFacilityType('Cash');

    expect(result).toEqual('cash');
  });
});
