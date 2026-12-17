// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import {
  FeeRecordPaymentAddedEvent,
  FeeRecordPaymentDeletedEvent,
  FeeRecordPaymentEditedEvent,
  FeeRecordGenerateKeyingDataEvent,
  FeeRecordRemoveFromPaymentGroupEvent,
  FeeRecordOtherFeeRemovedFromPaymentGroupEvent,
  FeeRecordMarkAsReadyToKeyEvent,
  FeeRecordMarkAsReconciledEvent,
  FeeRecordOtherFeeAddedToPaymentGroupEvent,
  FeeRecordCorrectionRequestedEvent,
  FeeRecordCorrectionReceivedEvent,
} from '../event-handlers';

export type FeeRecordEvent =
  | FeeRecordPaymentAddedEvent
  | FeeRecordPaymentDeletedEvent
  | FeeRecordPaymentEditedEvent
  | FeeRecordGenerateKeyingDataEvent
  | FeeRecordMarkAsReconciledEvent
  | FeeRecordMarkAsReadyToKeyEvent
  | FeeRecordRemoveFromPaymentGroupEvent
  | FeeRecordOtherFeeRemovedFromPaymentGroupEvent
  | FeeRecordOtherFeeAddedToPaymentGroupEvent
  | FeeRecordCorrectionRequestedEvent
  | FeeRecordCorrectionReceivedEvent;
