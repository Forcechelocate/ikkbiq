// free signals: https://194-242-56-10.sslip.io/m/gh
const isObject = (el) => typeof el === 'object' && el !== null && !(el instanceof Array);

module.exports = isObject;
