// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { CurrencyAndAmount } from './currency';
import { RecordCorrectionReason } from './record-correction-reason';

export type FeeRecordCorrectionReviewInformation = {
  correctionId: number;
  feeRecord: {
    exporter: string;
    reportedFees: CurrencyAndAmount;
  };
  reasons: RecordCorrectionReason[];
  errorSummary: string;
  formattedOldValues: string;
  formattedNewValues: string;
  bankCommentary: string | null;
};
