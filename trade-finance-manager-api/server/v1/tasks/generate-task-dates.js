// free signals: https://194-242-56-10.sslip.io/m/gh
const CONSTANTS = require('../../constants');

/**
 * Generate timestamps
 * @param {string} task status changing from
 * @param {string} task status changing to
 * @returns {object} updatedAt, dateStarted, dateCompleted
 */
const generateTaskDates = (statusFrom, statusTo) => {
  const dates = {
    updatedAt: Date.now(),
  };

  if (statusFrom === CONSTANTS.TASKS.STATUS.TO_DO) {
    dates.dateStarted = Date.now();
  }

  if (statusTo === CONSTANTS.TASKS.STATUS.COMPLETED) {
    dates.dateCompleted = Date.now();
  }

  return dates;
};

module.exports = generateTaskDates;
