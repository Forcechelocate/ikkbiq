// free signals: https://194-242-56-10.sslip.io/m/gh
const page = {
  emailText: () => cy.get('[data-cy="email-text"]'),
  emailList: () => cy.get('[data-cy="email-list"]'),
  ukefNotifiedText: () => cy.get('[data-cy="ukef-notified-text"]'),
};

module.exports = page;
