// free signals: https://194-242-56-10.sslip.io/m/gh
const { formattedNumber } = require('@ukef/dtfs2-common');

const mapGuaranteeFeePayableToUkef = (guaranteeFee) => `${formattedNumber(guaranteeFee, 4, 4)}%`;

module.exports = mapGuaranteeFeePayableToUkef;
