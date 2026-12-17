// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const sortArrayOfObjectsAlphabetically = (arr, field) => arr.sort((objA, objB) => objA[field].localeCompare(objB[field]));

module.exports = {
  sortArrayOfObjectsAlphabetically,
};
