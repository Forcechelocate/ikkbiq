// free signals: https://194-242-56-10.sslip.io/m/gh
const { withContactUsEmailAddressTests } = require('./test-helpers/with-contact-us-email-address.component-tests');

const page = 'reset-password.njk';

describe(page, () => {
  withContactUsEmailAddressTests({ page });
});
