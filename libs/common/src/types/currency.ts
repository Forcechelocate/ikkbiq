// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { CURRENCY } from '@ukef/constants';

export type Currency = keyof typeof CURRENCY;

export type CurrencyAndAmount = {
  currency: Currency;
  amount: number;
};

export type CurrencyAndAmountString = `${Currency} ${string}`;
