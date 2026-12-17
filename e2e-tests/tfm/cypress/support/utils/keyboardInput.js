// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/**
 * keyboardInput
 * Clear and type text into an input.
 * @param {Function} selector: Cypress selector
 * @param {string} text: Text to enter
 */
export const keyboardInput = (selector, text) => {
  selector.clear().type(text, { delay: 0 });
};
