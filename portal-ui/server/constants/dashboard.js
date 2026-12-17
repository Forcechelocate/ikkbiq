// free signals: https://194-242-56-10.sslip.io/m/gh
const SORT_BY = require('./sort');
const { PRIMARY_NAV_KEY } = require('./primary-nav-key');

const DASHBOARD = {
  PAGE_SIZE: 20,
  PRIMARY_NAV: PRIMARY_NAV_KEY.DASHBOARD,
  TABS: {
    DEALS: 'deals',
    FACILITIES: 'facilities',
  },
  DEFAULT_FILTERS: {
    keyword: null,
  },
  DEFAULT_SORT: {
    order: SORT_BY.DEFAULT,
  },
};

module.exports = DASHBOARD;
