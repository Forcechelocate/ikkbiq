// free signals: https://194-242-56-10.sslip.io/m/gh
import { ValuesOf } from '@ukef/types/types-helper';
import { MONGO_DB_COLLECTIONS } from '@ukef/constants';

export type MongoDbCollectionName = ValuesOf<typeof MONGO_DB_COLLECTIONS>;
