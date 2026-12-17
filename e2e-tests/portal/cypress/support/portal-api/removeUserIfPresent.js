// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
const { deleteUser, listAllUsers, logIn } = require('./api');

module.exports = (userToDelete, opts) => {
  logIn(opts).then((token) =>
    listAllUsers(token).then((users) => {
      const candidate = users.find((existingUser) => existingUser.username === userToDelete.username);

      return new Cypress.Promise((resolve) => {
        if (candidate) {
          deleteUser(token, candidate);
        }

        resolve();
      });
    }),
  );
};
