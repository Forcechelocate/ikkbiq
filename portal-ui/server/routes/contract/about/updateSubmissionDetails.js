// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const api = require('../../../api');

const updateSubmissionDetails = async (deal, postedSubmissionDetails, userToken) => {
  const submissionDetails = {
    ...postedSubmissionDetails,
  };

  // fix currency
  if (submissionDetails.supplyContractCurrency === '') {
    delete submissionDetails.supplyContractCurrency;
  }

  if (submissionDetails.supplyContractCurrency && !submissionDetails.supplyContractCurrency.id) {
    submissionDetails.supplyContractCurrency = {
      id: submissionDetails.supplyContractCurrency,
    };
  }

  await api.updateSubmissionDetails(deal, submissionDetails, userToken);
};

module.exports = updateSubmissionDetails;
