// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
const { logIn, updateLoan } = require('./api');

module.exports = (dealId, loanId, update, opts) => {
  console.info('updateLoan::');

  logIn(opts).then((token) => {
    updateLoan(dealId, loanId, update, token).then((persistedLoan) => persistedLoan);
  });
};
