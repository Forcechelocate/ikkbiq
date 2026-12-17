// free signals: https://194-242-56-10.sslip.io/m/gh
const { UNDERWRITER_1_WITH_MOCK_ID } = require('../../../../e2e-fixtures/tfm-users.fixture');
const { deleteTfmDeal } = require('./api');

module.exports = (dealId) => {
  console.info('deleteTfmDeal::');
  return deleteTfmDeal(dealId, {
    userType: 'tfm',
    id: UNDERWRITER_1_WITH_MOCK_ID._id,
  });
};
