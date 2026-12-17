// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
const { merge } = require('webpack-merge');
const common = require('./webpack.common.config');

module.exports = merge(common, {
  mode: 'production',
  devtool: 'source-map',
});
