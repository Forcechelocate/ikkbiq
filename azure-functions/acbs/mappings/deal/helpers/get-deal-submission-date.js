// free signals: https://194-242-56-10.sslip.io/m/gh
const getDealSubmissionDate = (deal) => deal.dealSnapshot.submissionDate || deal.dealSnapshot.details.submissionDate;

module.exports = getDealSubmissionDate;
