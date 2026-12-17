// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
class InvalidSignInOTPError extends Error {
  constructor(otpCode) {
    const message = `Invalid signInOTP: ${otpCode}`;
    super(message);
    this.name = this.constructor.name;
  }
}

module.exports = InvalidSignInOTPError;
