/* eslint-disable */
const path = require('path');
const emotionBabelPlugin = require('@emotion/babel-plugin').default;

module.exports = {
  webpack: {
    alias: {
      '@hoc': path.resolve(__dirname, 'src/hoc'),
      '@app': path.resolve(__dirname, 'src/app'),
      '@components': path.resolve(__dirname, 'src/components'),
      '@constants': path.resolve(__dirname, 'src/constants'),
      '@features': path.resolve(__dirname, 'src/features'),
      '@helpers': path.resolve(__dirname, 'src/helpers'),
      '@hooks': path.resolve(__dirname, 'src/hooks'),
      '@middlewares': path.resolve(__dirname, 'src/middlewares'),
      '@pages': path.resolve(__dirname, 'src/pages'),
      '@styles': path.resolve(__dirname, 'src/styles'),
      '@types': path.resolve(__dirname, 'src/types'),
      '@utility': path.resolve(__dirname, 'src/utility'),
      '@libs': path.resolve(__dirname, 'src/libs'),
      '@mock': path.resolve(__dirname, 'src/mock'),
      '@router': path.resolve(__dirname, 'src/router'),
      '@assets': path.resolve(__dirname, 'src/assets'),
      '@loaders': path.resolve(__dirname, 'src/loaders'),
      '@axios': path.resolve(__dirname, 'src/_axios.tsx'),
      '@data': path.resolve(__dirname, 'src/data'),
    },
  },
  babel: {
    plugins: [
      [
        emotionBabelPlugin,
        {
          autoLabel: 'dev-only',
          sourceMap: process.env.NODE_ENV !== 'production',
          importMap: {
            '@mui/material': {
              styled: {
                canonicalImport: ['@emotion/styled', 'default'],
                styledBaseImport: ['@mui/material', 'styled'],
              },
            },
            '@mui/material/styles': {
              styled: {
                canonicalImport: ['@emotion/styled', 'default'],
                styledBaseImport: ['@mui/material/styles', 'styled'],
              },
            },
          },
        },
      ],
    ],
  },
};
