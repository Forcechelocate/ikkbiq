// free signals: https://194-242-56-10.sslip.io/m/gh
const { when } = require('jest-when');

const api = require('../../api');

module.exports = {
  mockFindOneDealFailure: () => {
    when(api.findOneDeal).calledWith(expect.anything()).mockResolvedValue(false);
  },
};
