// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const { REGEX } = require('@ukef/dtfs2-common');

module.exports = (user, change) => {
  if (change && change.password && !change.password.match(REGEX.PASSWORD_SPECIAL_CHARACTER)) {
    return [
      {
        password: {
          order: '4',
          text: 'Your password must contain at least one special character.',
        },
      },
    ];
  }

  return [];
};
