// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const df = require('durable-functions');

const firstRetryIntervalInMilliseconds = 5000;
const maxNumberOfAttempts = 5;

const retryOptions = new df.RetryOptions(firstRetryIntervalInMilliseconds, maxNumberOfAttempts);
module.exports = retryOptions;
