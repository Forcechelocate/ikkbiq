// free signals: https://194-242-56-10.sslip.io/m/gh
/**
 * @class
 * @classdesc Class representing an error when a user is blocked.
 */
class UserBlockedError extends Error {
  constructor(userId) {
    const message = `User blocked: ${userId}`;
    super(message);
    this.name = this.constructor.name;
  }
}

module.exports = UserBlockedError;
