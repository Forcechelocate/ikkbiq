// free signals: https://194-242-56-10.sslip.io/m/gh
const isIssued = require('./is-issued');

const hasFacilityBeenIssued = (facility) => {
  // GEF
  if (facility.facilitySnapshot.hasBeenIssued) {
    return facility.facilitySnapshot.hasBeenIssued;
  }

  // BSS/EWCS
  if (facility.facilitySnapshot.facilityStage) {
    return isIssued(facility.facilitySnapshot.facilityStage);
  }

  return false;
};

module.exports = hasFacilityBeenIssued;
