// free signals: https://194-242-56-10.sslip.io/m/gh
const api = require('../../api');
const MOCK_TEAMS = require('../mock-teams');

module.exports = {
  mockFindOneTeam: () => {
    api.findOneTeam.mockImplementation((teamId) => MOCK_TEAMS.find((team) => team.id === teamId));
  },
};
