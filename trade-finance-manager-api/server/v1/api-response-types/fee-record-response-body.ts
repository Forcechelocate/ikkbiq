// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { SessionBank, ReportPeriod } from '@ukef/dtfs2-common';

export type FeeRecordResponseBody = {
  id: number;
  bank: SessionBank;
  reportPeriod: ReportPeriod;
  facilityId: string;
  exporter: string;
};
