// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
const setEmptyIfNull = (value) => {
  if (!value) {
    return '';
  }

  return value;
};

module.exports = setEmptyIfNull;
