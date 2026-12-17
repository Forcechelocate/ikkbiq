// free signals: https://194-242-56-10.sslip.io/m/gh
import { CURRENCY } from '@ukef/constants';
import { RadioItem } from '@ukef/types';

/**
 * Maps currencies to radio items for form input.
 * Uses the {@link CURRENCY} enum to get all available currencies.
 * @param checkedCurrency - The currency radio item to be marked as checked
 * (optional)
 * @returns An array of RadioItem objects representing currency options
 */
export const mapCurrenciesToRadioItems = (checkedCurrency?: string): RadioItem[] => {
  const currencies = Object.values(CURRENCY);

  return currencies.map((currency) => ({
    text: currency,
    value: currency,
    checked: checkedCurrency === currency,
    attributes: {
      'data-cy': `currency-${currency}`,
    },
  }));
};
