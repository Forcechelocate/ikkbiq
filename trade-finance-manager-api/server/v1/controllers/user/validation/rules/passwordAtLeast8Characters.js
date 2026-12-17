// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
module.exports = (user, change) => {
  if (change && change.password && change.password.length < 8) {
    return [
      {
        password: {
          order: '1',
          text: 'Your password must contain at least 8 characters.',
        },
      },
    ];
  }

  return [];
};
