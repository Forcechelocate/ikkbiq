// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { PortalUser } from '@ukef/dtfs2-common';
import { ObjectId } from 'mongodb';
import { mongoDbClient } from 'create-keying-sheet-tfm-facilities/database-client';

export const getPortalUserIdOrFail = async (): Promise<ObjectId> => {
  const usersCollection = await mongoDbClient.getCollection('users');
  const portalUser: PortalUser | null = await usersCollection.findOne({});

  if (!portalUser) {
    throw new Error(`Failed to get a portal user`);
  }

  return portalUser._id;
};
