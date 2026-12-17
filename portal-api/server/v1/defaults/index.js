// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
const CONSTANTS = require('../../constants');

const DEFAULTS = {
  DEAL: {
    dealType: CONSTANTS.DEAL.DEAL_TYPE.BSS_EWCS,
    status: 'Draft',
    eligibility: {
      status: 'Not started',
    },
    submissionDetails: {
      status: 'Not started',
    },
    bondTransactions: {
      items: [],
    },
    loanTransactions: {
      items: [],
    },
    summary: {},
    comments: [],
    editedBy: [],
    facilities: [],
    exporter: {},
    supportingInformation: {
      securityDetails: {
        exporter: null,
      },
    },
  },
};

module.exports = DEFAULTS;
