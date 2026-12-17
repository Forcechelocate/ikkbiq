// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { PENDING_RECONCILIATION } from '@ukef/constants';
import { FeeRecordEntityMockBuilder } from '.';
import { UtilisationReportEntityMockBuilder } from './utilisation-report.entity.mock-builder';

const mockUploadedUtilisationReport = UtilisationReportEntityMockBuilder.forStatus(PENDING_RECONCILIATION).build();

export const MOCK_FEE_RECORD_ENTITY = FeeRecordEntityMockBuilder.forReport(mockUploadedUtilisationReport).build();
