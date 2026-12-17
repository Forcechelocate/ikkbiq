// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
class EligibilityCriteria {
  constructor(req) {
    this.version = req.version;
    this.product = req.product;
    this.isInDraft = req.isInDraft;
    this.criteria = req.criteria;
    this.createdAt = req.createdAt;
    this.auditRecord = req.auditRecord;
  }
}

module.exports = {
  EligibilityCriteria,
};
