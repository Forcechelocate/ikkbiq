// free signals: https://194-242-56-10.sslip.io/m/gh
const DEFAULTS = {
  DEAL: {
    status: 'Draft',
    details: {},
    eligibility: {
      status: 'Not started',
      criteria: [],
    },
    submissionDetails: {
      status: 'Not started',
    },
    summary: {},
    comments: [],
    editedBy: [],
    facilities: [],
    exporter: {},
  },
  DEAL_TFM: {},
  FACILITY_TFM: {},
};

module.exports = DEFAULTS;
