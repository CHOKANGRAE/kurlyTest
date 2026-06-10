module.exports = {
  presets: [
    [
      '@babel/preset-env',
      {
        targets: {
          browsers: ['last 2 chrome versions'],
        },
      },
    ],
    '@babel/preset-react',
  ],
  plugins: [
    ['@babel/plugin-proposal-class-properties'],
    ['@babel/plugin-proposal-optional-chaining'],
    [
      'babel-plugin-root-import',
      {
        paths: [
          {
            rootPathSuffix: './src/apis',
            rootPathPrefix: '#apis/',
          },
          {
            rootPathSuffix: './src/assets',
            rootPathPrefix: '#assets/',
          },
          {
            rootPathSuffix: './src/common',
            rootPathPrefix: '#common/',
          },
          {
            rootPathSuffix: './src/components',
            rootPathPrefix: '#components/',
          },
          {
            rootPathSuffix: './src/data',
            rootPathPrefix: '#data/',
          },
          {
            rootPathSuffix: './src/nav',
            rootPathPrefix: '#nav/',
          },
          {
            rootPathSuffix: './src/pages',
            rootPathPrefix: '#pages/',
          },
          {
            rootPathSuffix: '.',
            rootPathPrefix: '/',
          },
        ],
      },
    ],
  ],
};
