// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
const rules = [];

module.exports = (facility) => {
  let errorList = {};

  for (let index = 0; index < rules.length; index += 1) {
    errorList = rules[index](facility, errorList);
  }

  return errorList;
};
