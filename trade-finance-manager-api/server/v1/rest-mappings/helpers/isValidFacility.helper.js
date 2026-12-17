// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const isValidFacility = (facility) => {
  const isValid = facility?.facilitySnapshot && facility?.tfm && facility?._id;

  return isValid;
};

module.exports = isValidFacility;
