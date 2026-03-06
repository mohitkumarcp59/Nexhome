// 'use strict';

// const gulp = require('gulp');
// const build = require('@microsoft/sp-build-web');
// build.addSuppression(`Warning - [sass] The local CSS class 'ms-Grid' is not camelCase and will not be type-safe.`);

// build.initialize(gulp);


'use strict';

const gulp = require('gulp');
const build = require('@microsoft/sp-build-web');

/* Suppress known SASS warnings */
build.addSuppression(
  `Warning - [sass] The local CSS class 'ms-Grid' is not camelCase and will not be type-safe.`
);

/* 🔧 Fix: Force UglifyJS to output ASCII only (prevents Invalid hex-character error) */
build.configureWebpack.mergeConfig({
  additionalConfiguration: (generatedConfiguration) => {
    if (generatedConfiguration.plugins) {
      generatedConfiguration.plugins.forEach((plugin) => {
        if (
          plugin &&
          plugin.constructor &&
          plugin.constructor.name === 'UglifyJsPlugin'
        ) {
          plugin.options.uglifyOptions = plugin.options.uglifyOptions || {};
          plugin.options.uglifyOptions.output = {
            ascii_only: true
          };
        }
      });
    }
    return generatedConfiguration;
  }
});

build.initialize(gulp);
