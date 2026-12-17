// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
export class InvalidReportPeriodScheduleError extends Error {
  constructor(message: string) {
    super(message);
    this.name = this.constructor.name;
  }
}
