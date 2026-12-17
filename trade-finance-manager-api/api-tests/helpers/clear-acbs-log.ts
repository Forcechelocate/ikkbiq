// free signals: https://194-242-56-10.sslip.io/m/gh
import { Collection } from 'mongodb';
import { mongoDbClient } from '../../server/drivers/db-client';

export const clearACBSLog = async () => {
  const collection = (await mongoDbClient.getCollection('durable-functions-log')) as Collection;

  return await collection.deleteMany({});
};
