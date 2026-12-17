// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
const getObjectPropertyValueFromStringPath = (object, field) =>
  field.split('.').reduce((previous, current) => {
    if (previous && previous[current] !== undefined) {
      return previous[current];
    }

    return null;
  }, object);

module.exports = getObjectPropertyValueFromStringPath;
