// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const { roundNumber } = require('@ukef/dtfs2-common');
const { decimalsCount } = require('@ukef/dtfs2-common/frontend');
const { getNowAsEpochMillisecondString } = require('../../utils/date');

const calculateUkefExposure = (facilityValueInGBP, coverPercentage) => {
  let ukefExposure;

  const calculation = facilityValueInGBP * (coverPercentage / 100);
  const totalDecimals = decimalsCount(calculation);

  if (totalDecimals > 2) {
    ukefExposure = roundNumber(calculation, 2);
  } else {
    ukefExposure = calculation;
  }

  return {
    ukefExposure,
    ukefExposureCalculationTimestamp: getNowAsEpochMillisecondString(),
  };
};

module.exports = calculateUkefExposure;
