// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const checkFeeRecordCorrectionRequestPage = {
  reasonsChangeLink: () => cy.get(`a[data-cy="change-record-correction-reason-link"]`),
  additionalInfoChangeLink: () => cy.get(`a[data-cy="change-record-correction-additional-info-link"]`),
};

module.exports = { checkFeeRecordCorrectionRequestPage };
