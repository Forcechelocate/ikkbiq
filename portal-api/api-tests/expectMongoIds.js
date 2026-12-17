// free signals: https://194-242-56-10.sslip.io/m/gh
const expectMongoId = (obj) => ({
  _id: expect.any(String),
  ...obj,
});

const expectMongoIds = (list) => list.map(expectMongoId);

module.exports = {
  expectMongoId,
  expectMongoIds,
};
