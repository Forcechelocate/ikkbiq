// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const { SqlDbDataSource } = require('@ukef/dtfs2-common/sql-db-connection');
const { testApi } = require('./api-tests/test-api');
const { mongoDbClient: db } = require('./server/drivers/db-client');

jest.mock('node-cron', () => ({
  schedule: jest.fn(),
  validate: jest.fn(),
}));

jest.mock('./server/services/change-stream/setupChangeStream', () => ({
  setupChangeStream: jest.fn(),
}));

beforeAll(async () => {
  await testApi.initialise();

  if (!console.error.mock) {
    jest.spyOn(console, 'error').mockImplementation(() => {});
  }
});

afterAll(async () => {
  await db.close();
  await SqlDbDataSource.destroy();

  if (console.error.mock) {
    console.error.mockRestore();
  }
});
