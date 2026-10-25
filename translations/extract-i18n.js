'use strict';

const path = require('path');
const { writeExports } = require('./extract-i18n-lib.js');

writeExports({
    html: path.join(__dirname, '..', 'kml.html'),
    format: 'inline-js',
    dataVar: 'I18N_KML_DATA',
});
