// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
module.exports = (facility, opts) => cy.insertManyGefFacilities([facility], opts).then((inserted) => inserted[0]);
