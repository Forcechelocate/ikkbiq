// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const { sendDealSubmitEmails } = require('./send-deal-submit-emails');

describe('sendDealSubmitEmails', () => {
  it('should return false when there is no deal', async () => {
    const result = await sendDealSubmitEmails();
    expect(result).toEqual(false);
  });
});
