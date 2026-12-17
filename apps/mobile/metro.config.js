const { getDefaultConfig } = require('expo/metro-config');
require('./synthesize.cjs');
module.exports = getDefaultConfig(__dirname);
