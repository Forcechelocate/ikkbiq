// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { OneIndexedMonth } from './date';

export type BankReportPeriodSchedulePeriod = {
  startMonth: OneIndexedMonth;
  endMonth: OneIndexedMonth;
};

export type BankReportPeriodSchedule = BankReportPeriodSchedulePeriod[];
