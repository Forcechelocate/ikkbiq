// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
const { ROLES } = require('@ukef/dtfs2-common');

export const getRolesListExcluding = (rolesToExclude) => {
  const roleValues = Object.values(ROLES);
  return roleValues.filter((role) => rolesToExclude.includes(role) === false);
};

export const COMMON_ROLE_COMBINATIONS = {
  ALL_ROLES: Object.values(ROLES),
  NON_MAKER_ROLES: getRolesListExcluding([ROLES.MAKER]),
  NON_CHECKER_ROLES: getRolesListExcluding([ROLES.CHECKER]),
  NON_MAKER_OR_CHECKER_ROLES: getRolesListExcluding([ROLES.MAKER, ROLES.CHECKER]),
  NON_MAKER_OR_CHECKER_OR_ADMIN_ROLES: getRolesListExcluding([ROLES.MAKER, ROLES.CHECKER, ROLES.ADMIN]),
};

module.exports = COMMON_ROLE_COMBINATIONS;
