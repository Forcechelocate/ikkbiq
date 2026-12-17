// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const { MONGO_DB_COLLECTIONS } = require('@ukef/dtfs2-common');
const wipeDB = require('../../wipeDB');
const { testApi } = require('../../test-api');
const { DEALS } = require('../../../server/constants');

const newDeal = {
  dealType: DEALS.DEAL_TYPE.GEF,
  status: 'Draft',
};

describe('/v1/portal/gef/deals', () => {
  beforeAll(async () => {
    await wipeDB.wipe([MONGO_DB_COLLECTIONS.DEALS, MONGO_DB_COLLECTIONS.FACILITIES]);
  });

  describe('POST /v1/portal/gef/deals', () => {
    it('creates a deal', async () => {
      const { body, status } = await testApi.post(newDeal).to('/v1/portal/gef/deals');

      expect(status).toEqual(200);

      expect(body).toEqual({ _id: expect.any(String) });

      const { body: dealAfterCreation } = await testApi.get(`/v1/portal/gef/deals/${body._id}`);

      expect(dealAfterCreation).toEqual({
        _id: body._id,
        ...newDeal,
      });
    });
  });
});
