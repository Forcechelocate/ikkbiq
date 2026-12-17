// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/**
 * Get a deal ID from the URL
 */
export const getDealIdFromUrl = () => {
  cy.url().then((url) => {
    const urlSplit = url.split('/');

    const dealId = urlSplit[5];

    return dealId;
  });
};
