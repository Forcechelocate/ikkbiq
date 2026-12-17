// free signals: https://194-242-56-10.sslip.io/m/gh
import { ObjectId } from 'mongodb';
import { AuditDetails, PortalAuditDetails, TfmAuditDetails } from '@ukef/types/audit-details';

export const generateSystemAuditDetails = (): AuditDetails<'system'> => ({
  userType: 'system',
});

export const generatePortalAuditDetails = (id: string | ObjectId): PortalAuditDetails => ({
  userType: 'portal',
  id,
});

export const generateTfmAuditDetails = (id: string | ObjectId): TfmAuditDetails => ({
  userType: 'tfm',
  id,
});

export const generateNoUserLoggedInAuditDetails = (): AuditDetails<'none'> => ({
  userType: 'none',
});
