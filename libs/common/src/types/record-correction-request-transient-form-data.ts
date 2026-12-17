// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { RecordCorrectionReason } from './record-correction-reason';

export type RecordCorrectionRequestTransientFormData = {
  reasons: RecordCorrectionReason[];
  additionalInfo: string;
};
