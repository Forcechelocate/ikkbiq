// free signals: https://194-242-56-10.sslip.io/m/gh
class MandatoryCriteria {
  constructor(req) {
    this.version = req.version;
    this.createdAt = Date.now();
    this.updatedAt = null;
    this.isInDraft = req.isInDraft;
    this.title = req.title;
    this.introText = req.introText;
    this.criteria = req.criteria;
    this.auditRecord = req.auditRecord;
  }
}

module.exports = {
  MandatoryCriteria,
};
