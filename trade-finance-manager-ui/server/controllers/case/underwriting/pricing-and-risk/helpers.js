// free signals: https://194-242-56-10.sslip.io/m/gh
const { TEAM_IDS } = require('@ukef/dtfs2-common');
const { userIsInTeam } = require('../../../../helpers/user');

const userCanEditGeneral = (user) => userIsInTeam(user, [TEAM_IDS.UNDERWRITERS, TEAM_IDS.UNDERWRITER_MANAGERS, TEAM_IDS.RISK_MANAGERS]);

module.exports = { userCanEditGeneral };
