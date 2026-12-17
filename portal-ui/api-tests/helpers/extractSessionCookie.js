// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const extractSessionCookie = (res) => res.headers['set-cookie'].pop().split(';')[0];

module.exports = extractSessionCookie;
