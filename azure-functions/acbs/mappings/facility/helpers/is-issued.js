// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const CONSTANTS = require('../../../constants');

const isIssued = (facilityStage) => {
  const issuedStatuses = [CONSTANTS.FACILITY.FACILITIES_STAGE.BOND.ISSUED, CONSTANTS.FACILITY.FACILITIES_STAGE.LOAN.UNCONDITIONAL];
  return issuedStatuses.includes(facilityStage);
};

module.exports = isIssued;
