// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const { addAccurateStatusesToBonds } = require('./bonds');
const { addAccurateStatusesToLoans } = require('./loans');
const { aboutSupplyContractStatus } = require('./about');

exports.dealSectionStatuses = (deal) => ({
  ...deal,
  bondTransactions: addAccurateStatusesToBonds(deal.status, deal.submissionType, deal.bondTransactions),
  loanTransactions: addAccurateStatusesToLoans(deal.status, deal.submissionType, deal.loanTransactions),
  submissionDetails: {
    ...deal.submissionDetails,
    status: aboutSupplyContractStatus(deal.submissionDetails),
  },
});
