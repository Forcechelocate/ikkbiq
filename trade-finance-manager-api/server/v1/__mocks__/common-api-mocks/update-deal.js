// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const api = require('../../api');
const ALL_MOCK_DEALS = require('../mock-deals');

module.exports = {
  mockUpdateDeal: (mockDealToReturn = undefined) => {
    api.updateDeal.mockImplementation(({ dealId, dealUpdate }) => {
      let deal = mockDealToReturn || ALL_MOCK_DEALS.find((deal) => deal._id === dealId);

      // if stage is updated, add to the mock deal.
      if (dealUpdate.tfm?.stage) {
        deal = {
          ...deal,
          tfm: {
            ...dealUpdate.tfm,
            tasks: dealUpdate.tfm.tasks,
          },
        };

        if (!mockDealToReturn) {
          const dealIndex = ALL_MOCK_DEALS.findIndex((deal) => deal._id === dealId);
          ALL_MOCK_DEALS[dealIndex] = deal;
        }
      }

      return {
        dealSnapshot: {
          ...deal,
        },
        ...dealUpdate,
      };
    });
  },
};
