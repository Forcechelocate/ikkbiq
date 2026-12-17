// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const dealsPage = require('../../../e2e/pages/dealsPage');

module.exports = (numberOfRows) => {
  dealsPage.dealsTableRows().should('have.length', numberOfRows);
};
