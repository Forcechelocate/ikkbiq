// free signals: https://194-242-56-10.sslip.io/m/gh
const api = require('../api');

const sendTfmEmail = async (templateId, sendToEmailAddress, emailVariables) => {
  const emailResponse = await api.sendEmail(templateId, sendToEmailAddress, emailVariables);

  return emailResponse;
};

module.exports = sendTfmEmail;
