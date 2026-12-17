// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const dashIfEmpty = (text) => {
  if (!text) {
    return '-';
  }

  const textStr = String(text);

  const isEmpty = !(textStr && textStr.trim().length > 0 && textStr !== 'NaN');
  return isEmpty ? '-' : textStr;
};

module.exports = dashIfEmpty;
