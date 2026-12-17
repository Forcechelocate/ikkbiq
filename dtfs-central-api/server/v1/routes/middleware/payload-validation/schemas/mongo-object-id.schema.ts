// free signals: https://194-242-56-10.sslip.io/m/gh
import zod from 'zod';
import { ObjectId } from 'mongodb';

export const MongoObjectIdSchema = zod.coerce.string().refine((maybeId) => ObjectId.isValid(maybeId), {
  message: '_id must be a valid mongo object id',
});
