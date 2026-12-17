// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const { REGEX } = require('@ukef/dtfs2-common');

module.exports = {
  UKEF_ID: REGEX.UKEF_ID,
  PARTY_URN: REGEX.PARTY_URN,
  NUMERIC_ID: REGEX.DATE_YEAR_DIGITS,
  DATE: REGEX.DAY_MONTH_NAME_YEAR,
};
