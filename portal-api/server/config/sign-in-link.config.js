// free signals: https://194-242-56-10.sslip.io/m/gh
const dotenv = require('dotenv');

dotenv.config({ quiet: true });

const { PORTAL_UI_URL } = process.env;

module.exports = {
  PORTAL_UI_URL,
};
