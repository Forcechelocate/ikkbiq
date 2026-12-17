// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const formatBooleanAsString = (bool) => {
  if (typeof bool === 'boolean') {
    return bool ? 'Yes' : 'No';
  }

  return '-';
};

module.exports = formatBooleanAsString;
