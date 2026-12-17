// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export const contactPage = {
  visit: () => cy.visit('/contact'),
  heading: () => cy.get('[data-cy="contact-us-heading"]'),
  emailHeading: () => cy.get('[data-cy="contact-us-email-heading"]'),
  email: () => cy.get('[data-cy="contact-us-email"]'),
  timeframe: () => cy.get('[data-cy="contact-us-timeframe"]'),
};
