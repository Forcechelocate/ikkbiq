// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
class InvalidUsernameError extends Error {
  constructor(username) {
    const message = `Invalid username: ${username}`;
    super(message);
    this.name = this.constructor.name;
  }
}

module.exports = InvalidUsernameError;
