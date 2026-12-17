// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { Document, WithoutId } from 'mongodb';

export const withoutMongoId = <TDocument extends Document>(objectWithId: TDocument): WithoutId<TDocument> => {
  const { _id, ...rest } = objectWithId;
  console.info('MongoID has been removed %s', _id);

  return rest;
};
