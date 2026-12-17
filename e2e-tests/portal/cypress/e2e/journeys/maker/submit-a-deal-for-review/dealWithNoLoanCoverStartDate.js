// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const { oneMonth } = require('@ukef/dtfs2-common/test-helpers');
const dealReadyToSubmitForReview = require('./dealReadyToSubmitForReview');

const dealWithNoCoverStartDate = { ...dealReadyToSubmitForReview };

const loan = dealWithNoCoverStartDate.mockFacilities.find((facility) => facility.type === 'Loan');

loan['coverEndDate-day'] = oneMonth.dayLong;
loan['coverEndDate-month'] = oneMonth.monthLong;
loan['coverEndDate-year'] = oneMonth.year;
loan.facilityStage = 'Unconditional';
loan.hasBeenIssued = true;

module.exports = dealWithNoCoverStartDate;
