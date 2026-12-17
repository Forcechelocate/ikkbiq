// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const { getUser, login } = require('./api');

module.exports = (usernameToGet, opts) => {
  console.info('getUser::');
  const { username, password } = opts;

  return login(username, password).then((token) => getUser(usernameToGet, token));
};
