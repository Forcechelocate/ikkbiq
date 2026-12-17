// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const { insertGefFacility, logIn } = require('./api');

module.exports = (facilities, opts) => {
  console.info('createManyGefFacilities::');
  logIn(opts).then((token) => {
    const persisted = [];

    for (const facility of facilities) {
      insertGefFacility(facility, token).then((response) => {
        persisted.push(response);

        if (persisted.length === facilities.length) {
          return persisted;
        }
      });
    }
  });
};
