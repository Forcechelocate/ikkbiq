// free signals: https://194-242-56-10.sslip.io/m/gh
const crypto = require('node:crypto');

class CryptographicallyStrongGenerator {
  randomBytes(numberOfBytes) {
    return crypto.randomBytes(numberOfBytes);
  }

  randomHexString(numberOfBytes) {
    return this.randomBytes(numberOfBytes).toString('hex');
  }
}

module.exports = {
  CryptographicallyStrongGenerator,
};
