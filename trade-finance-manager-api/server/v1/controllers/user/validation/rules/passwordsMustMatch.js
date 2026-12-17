// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
module.exports = (user, change) => {
  if (change && change.password !== change.passwordConfirm) {
    return [
      {
        passwordConfirm: {
          order: '1',
          text: 'Your passwords must match.',
        },
      },
    ];
  }

  return [];
};
