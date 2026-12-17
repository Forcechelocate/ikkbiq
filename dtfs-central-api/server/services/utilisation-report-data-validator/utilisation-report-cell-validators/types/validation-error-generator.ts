// free signals: https://194-242-56-10.sslip.io/m/gh
import { UtilisationReportDataValidationError, UtilisationReportCsvCellData, UtilisationReportCsvRowData } from '@ukef/dtfs2-common';

export type UtilisationReportCellValidationErrorGenerator = (
  cellData: UtilisationReportCsvCellData | undefined,
  exporterName?: string | null,
) => UtilisationReportDataValidationError | null | Promise<UtilisationReportDataValidationError | null>;

export type UtilisationReportRowValidationErrorGenerator = (
  rowData: UtilisationReportCsvRowData,
) => UtilisationReportDataValidationError | null | Promise<UtilisationReportDataValidationError | null>;
