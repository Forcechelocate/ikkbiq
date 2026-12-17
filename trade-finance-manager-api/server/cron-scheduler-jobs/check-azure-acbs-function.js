// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const defaultSchedule = '*/10 * * * *';
const schedule = process.env.AZURE_ACBS_FUNCTION_SCHEDULE || defaultSchedule;

const acbsController = require('../v1/controllers/acbs.controller');

/**
 * @type {import('@ukef/dtfs2-common').CronSchedulerJob}
 */
const checkAzureAcbsFunction = {
  cronExpression: schedule,
  description: 'Check Azure ACBS Function messages',
  task: acbsController.checkAzureAcbsFunction,
};

module.exports = { checkAzureAcbsFunction };
