// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { ObjectId } from 'mongodb';
import { TfmUser } from '@ukef/types';

export const aTfmUser = (): TfmUser => ({
  _id: new ObjectId(),
  username: 'test-user',
  email: 'test-user@test.com',
  firstName: 'Test',
  lastName: 'User',
  teams: [],
  timezone: 'London',
  salt: '',
  hash: '',
  status: 'active',
});
