// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { UtilisationReportDataValidationError } from '@ukef/dtfs2-common';

export type ValidateUtilisationReportDataResponseBody = {
  csvValidationErrors: UtilisationReportDataValidationError[];
};
