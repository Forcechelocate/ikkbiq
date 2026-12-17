// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
const SORT_BY = {
  ASCENDING: 'ascending',
  DESCENDING: 'descending',
  DEFAULT: {
    DEALS: {
      field: 'tfm.dateReceivedTimestamp',
      order: 'descending',
    },
    FACILITIES: {
      field: 'ukefFacilityId',
      order: 'ascending',
    },
  },
};

module.exports = {
  SORT_BY,
  PAGE_SIZE: 20,
};
