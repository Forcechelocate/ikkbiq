// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { ObjectId, WithId } from 'mongodb';
import { AuditDatabaseRecord } from '@ukef/types/audit-database-record';

export type DeletionAuditLog = WithId<{
  collectionName: string;
  deletedDocumentId: ObjectId;
  auditRecord: AuditDatabaseRecord;
  expireAt: Date;
}>;
