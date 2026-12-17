// free signals: https://194-242-56-10.sslip.io/m/gh
const loginAsRole = (role) => () => ({
  success: true,
  token: 'mock token',
  user: { roles: [role] },
});

module.exports = loginAsRole;
