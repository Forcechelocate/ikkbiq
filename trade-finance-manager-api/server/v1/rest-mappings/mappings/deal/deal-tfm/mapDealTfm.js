// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const mapSupplyContractValueInGBP = require('./mapSupplyContractValueInGBP');

const mapDealTfm = (deal) => {
  const { tfm: dealTfm } = deal;

  if (!dealTfm) {
    return false;
  }

  const { supplyContractValueInGBP } = dealTfm;

  const result = {
    ...dealTfm,
    supplyContractValueInGBP: mapSupplyContractValueInGBP(supplyContractValueInGBP),
  };

  return result;
};

module.exports = mapDealTfm;
