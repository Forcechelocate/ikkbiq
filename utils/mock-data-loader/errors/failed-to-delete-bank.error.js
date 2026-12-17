// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
class FailedToDeleteBankError extends Error {
  constructor({ bankId, cause = undefined }) {
    const message = `Failed to delete bank: ${bankId}`;
    super(message, { cause });
    this.name = this.constructor.name;
  }
}

module.exports = FailedToDeleteBankError;
