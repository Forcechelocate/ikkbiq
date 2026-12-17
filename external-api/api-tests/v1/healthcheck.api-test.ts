// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { app } from '@ukef/external-api/server/createApp';
import { api } from '@ukef/external-api/api-tests/api';

const { get } = api(app);

describe('Healthcheck', () => {
  it('should return 200 if server is healthy', async () => {
    const res = await get(`/healthcheck`);
    expect(res.body.uptime).toBeGreaterThan(0);
    expect(res.status).toEqual(200);
  });
});
