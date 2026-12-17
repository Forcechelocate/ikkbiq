// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const getDealId = (deal) => {
  if (deal.dealSnapshot.ukefDealId) {
    return deal.dealSnapshot.ukefDealId.padStart(10, 0);
  }

  return deal.dealSnapshot.details.ukefDealId.padStart(10, 0);
};

module.exports = getDealId;
