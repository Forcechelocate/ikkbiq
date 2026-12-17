// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
class InvalidCollectionNameError extends Error {
  constructor(message) {
    super(message);
    this.name = this.constructor.name;
  }
}

module.exports = InvalidCollectionNameError;
