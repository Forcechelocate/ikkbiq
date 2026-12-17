// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
/**
 * Extract the amendment ID from the current URL
 * @returns {string} The amendment ID
 */
export const getAmendmentIdFromUrl = () => {
  return cy.url().then((url) => {
    const urlSplit = url.split('/');
    return urlSplit[9];
  });
};
