// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const { dateHasAllValues } = require('../validation/fields/date');

exports.hasAllIssuedDateValues = (facility) => {
  const { 'issuedDate-day': issuedDateDay, 'issuedDate-month': issuedDateMonth, 'issuedDate-year': issuedDateYear } = facility;

  const hasIssuedDate = dateHasAllValues(issuedDateDay, issuedDateMonth, issuedDateYear);

  if (hasIssuedDate) {
    return true;
  }

  return false;
};
