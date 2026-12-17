// free signals: https://194-242-56-10.sslip.io/m/gh
const userHasRole = ({ user, targetRole }) => {
  const { roles: userRoles } = user;
  return userRoles.includes(targetRole);
};

/**
 * Returns true if the user has at least one of allowedRoles.
 * Returns false otherwise.
 * @param {{ user: { roles: string[] }, allowedRoles: string[] }}
 * @returns {boolean}
 */
const userHasAtLeastOneAllowedRole = ({ user, allowedRoles }) => allowedRoles.some((allowedRole) => userHasRole({ user, targetRole: allowedRole }));

module.exports = {
  userHasAtLeastOneAllowedRole,
};
