// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const { CURRENCY, formattedNumber, getGBPValue } = require('@ukef/dtfs2-common');
const { findLatestCompletedAmendment } = require('../../helpers/amendment.helpers');

const mapFacilityValue = (currencyId, value, facility) => {
  if (facility) {
    const { tfm: facilityTfm } = facility;

    // if there are amendments in facility
    if (facility?.amendments?.length) {
      const { exchangeRate } = facilityTfm;
      const { value: latestAmendmentValue } = findLatestCompletedAmendment(facility.amendments);

      // if latest completed amendment contains value
      if (latestAmendmentValue) {
        const valueInGBP = getGBPValue(exchangeRate, latestAmendmentValue);
        return `${CURRENCY.GBP} ${formattedNumber(valueInGBP)}`;
      }
    }

    if (facilityTfm?.facilityValueInGBP) {
      const { facilityValueInGBP } = facilityTfm;

      if (currencyId !== CURRENCY.GBP) {
        return `${CURRENCY.GBP} ${formattedNumber(facilityValueInGBP)}`;
      }
    }
  }

  return `${currencyId} ${formattedNumber(value)}`;
};

module.exports = mapFacilityValue;
