// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const ROLES = require('../../server/constants/roles');

export const getRolesListExcluding = (rolesToExclude) => {
  const roleValues = Object.values(ROLES);
  return roleValues.filter((role) => rolesToExclude.includes(role) === false);
};

export const COMMON_ROLE_COMBINATIONS = {
  NON_MAKER_ROLES: getRolesListExcluding([ROLES.MAKER]),
  NON_CHECKER_ROLES: getRolesListExcluding([ROLES.CHECKER]),
  NON_MAKER_OR_CHECKER_ROLES: getRolesListExcluding([ROLES.MAKER, ROLES.CHECKER]),
  NON_MAKER_OR_CHECKER_OR_ADMIN_ROLES: getRolesListExcluding([ROLES.MAKER, ROLES.CHECKER, ROLES.ADMIN]),
};

module.exports = {
  getRolesListExcluding,
  COMMON_ROLE_COMBINATIONS,
};
