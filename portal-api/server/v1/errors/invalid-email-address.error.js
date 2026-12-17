// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
class InvalidEmailAddressError extends Error {
  constructor(email) {
    const message = `Invalid email address: ${email}`;
    super(message);
    this.name = this.constructor.name;
  }
}

module.exports = InvalidEmailAddressError;
