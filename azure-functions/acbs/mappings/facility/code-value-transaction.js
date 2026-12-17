// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/*
  "lenderTypeCode"                    Lender type code, default to `100`
  "initialBundleStatusCode"           Initial bundle status code, default to `3`
  "facilityTransactionCodeValueCode"  Facility transaction code value code, default to `A
 */
const CONSTANTS = require('../../constants');

const codeValueTransaction = () => {
  try {
    return {
      lenderTypeCode: CONSTANTS.FACILITY.LENDER_TYPE.TYPE1,
      initialBundleStatusCode: CONSTANTS.FACILITY.BUNDLE_STATUS.STATUS3,
      facilityTransactionCodeValueCode: CONSTANTS.FACILITY.TRANSACTION_CODE.TYPEA,
    };
  } catch (error) {
    console.error('Unable to map facility code value transaction record. %o', error);
    return false;
  }
};

module.exports = codeValueTransaction;
