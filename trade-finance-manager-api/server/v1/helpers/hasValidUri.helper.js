// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const Joi = require('joi');

exports.hasValidUri = (uri) => {
  const schema = Joi.string().uri({ scheme: ['http', 'https'] });
  const validate = schema.validate(uri);
  const isValid = !validate.error;
  return isValid;
};
