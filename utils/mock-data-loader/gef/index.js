// free signals: https://194-242-56-10.sslip.io/m/gh
const MANDATORY_CRITERIA_VERSIONED = require('./mandatoryCriteriaVersioned');
const ELIGIBILITY_CRITERIA = require('./eligibilityCriteria');
const ELIGIBILITY_CRITERIA_AMENDMENTS = require('./eligibilityCriteriaAmendments');
const APPLICATION = require('./application');
const EXPORTER = require('./exporter');
const FACILITIES = require('./facilities');

const MOCKS = {
  MANDATORY_CRITERIA_VERSIONED,
  ELIGIBILITY_CRITERIA,
  ELIGIBILITY_CRITERIA_AMENDMENTS,
  EXPORTER,
  FACILITIES,
  APPLICATION,
};

module.exports = MOCKS;
