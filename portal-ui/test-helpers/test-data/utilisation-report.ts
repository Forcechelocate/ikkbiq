// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { RECONCILIATION_COMPLETED } from '@ukef/dtfs2-common';
import { UtilisationReportResponseBody } from '@ukef/portal-ui/server/api-response-types';

export const aUtilisationReportResponse = (): UtilisationReportResponseBody => ({
  id: 12,
  bankId: '12',
  reportPeriod: {
    start: {
      month: 11,
      year: 2023,
    },
    end: {
      month: 11,
      year: 2023,
    },
  },
  dateUploaded: '2023-02-01T00:00',
  azureFileInfo: {
    folder: 'folder_name',
    filename: 'test_file.csv',
    fullPath: 'folder_name/test_file.csv',
    url: 'url',
    mimetype: 'mimetype',
  },
  uploadedByUser: {
    id: '5099803df3f4948bd2f98391',
    firstname: 'first',
    surname: 'last',
  },
  status: RECONCILIATION_COMPLETED,
});
