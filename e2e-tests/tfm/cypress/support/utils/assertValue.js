// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/**
 * assertValue
 * Check an element's value
 * @param {object} selector: Cypress selector
 * @param {string} expectedValue: Expected value
 */
export const assertValue = (selector, expectedValue) => {
  selector.input().should('have.value', expectedValue);
};
