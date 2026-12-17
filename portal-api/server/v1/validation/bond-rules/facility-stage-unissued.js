// free signals: https://194-242-56-10.sslip.io/m/gh
const { hasValue } = require('../../../utils/string');
const ukefGuaranteeInMonths = require('../fields/ukef-guarantee-in-months');

module.exports = (bond, errorList) => {
  let newErrorList = { ...errorList };
  const { facilityStage } = bond;

  const isUnissued = hasValue(facilityStage) && facilityStage === 'Unissued';

  if (isUnissued) {
    newErrorList = ukefGuaranteeInMonths(bond, newErrorList);
  }

  return newErrorList;
};
