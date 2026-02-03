const { shareAll, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({

  name: 'micro-suite-host',

  // exposes: {
  //   './Component': './src\app\app.ts',
  // },
  remotes: {
    routes: 'http://localhost:4300/remoteEntry.js'
  },

  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requiredVersion: 'auto' }),
    "shared-theme": { singleton: true, strictVersion: true },
  },

});
