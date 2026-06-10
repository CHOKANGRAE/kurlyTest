const CracoLessPlugin = require('./thirdparty/craco-less');
const BabelConfig = require('./babel.config');

module.exports = {
  eslint: {
    enable: false,
  },
  babel: {
    loaderOptions: (babelLoaderOptions, { env, paths }) => {
      babelLoaderOptions.babelrc = false;
      return babelLoaderOptions;
    },
  },
  plugins: [
    {
      plugin: CracoLessPlugin,
      options: {
        lessOptions: {
          modifyVars: {
            '@primary-color': '#5F0080',
            '@second-color': '#9F66B3',
            '@third-color': '#F2EAFE',
            '@danger-color': '#FF2744',
            '@error-color': '#FF2744',
            '@border-color': '#DEDEDF',
            '@border-color2': '#F9FAFB',
            '@black-color': '#333333',
            '@black2-color': '#666666',
            '@black3-color': '#989898',
            '@grey-color': '#BCBCBC',
            '@disabled-color': '#BCBCBC',
            '@line-color': '#DEDEDF',
            '@line2-color': '#F9FAFB',
            '@text-color': '#333333',
          },
          javascriptEnabled: true,
        },
      },
    },
  ],
};
