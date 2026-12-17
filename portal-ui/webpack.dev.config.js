// free signals: https://194-242-56-10.sslip.io/m/gh
const { merge } = require('webpack-merge');
const common = require('./webpack.common.config');

module.exports = merge(common, {
  mode: 'development',
  devtool: 'source-map',
});
