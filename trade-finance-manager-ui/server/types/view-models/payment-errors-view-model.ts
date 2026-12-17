// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { ErrorSummaryViewModel } from './error-summary-view-model';

export type PaymentDateErrorViewModel = { message: string; dayError: boolean; monthError: boolean; yearError: boolean };

export type PaymentErrorsViewModel = {
  paymentCurrencyErrorMessage?: string;
  paymentAmountErrorMessage?: string;
  paymentDateError?: PaymentDateErrorViewModel;
  paymentReferenceErrorMessage?: string;
  addAnotherPaymentErrorMessage?: string;
  errorSummary: ErrorSummaryViewModel[];
};
