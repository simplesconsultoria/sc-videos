// Development only: this file is not in the `files` of the package.
//
// `../videos-core` is shared with the Aurora app in `../../aurora`, and its
// `node_modules` holds the React of the last app installed, so webpack could
// bundle a second React for it. Always use the React of the Volto app, the one
// this package resolves, as only the Volto app installs it.
const path = require('path');

const reactDir = (name) =>
  path.dirname(require.resolve(`${name}/package.json`));

const plugins = (defaultPlugins) => defaultPlugins;

const modify = (config) => {
  config.resolve.alias = {
    ...config.resolve.alias,
    react: reactDir('react'),
    'react-dom': reactDir('react-dom'),
  };
  return config;
};

module.exports = { plugins, modify };
