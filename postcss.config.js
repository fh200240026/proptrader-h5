export default {
  plugins: {
    autoprefixer: {
      overrideBrowserslist: [
        'Android >= 4.0',
        'iOS >= 8',
        'Chrome >= 61',
        'Safari >= 11',
        'last 2 versions',
        '> 1%'
      ]
    },
    'postcss-px-to-viewport-8-plugin': {
      unitToConvert: 'px',
      viewportWidth: 375,
      unitPrecision: 5,
      propList: ['*'],
      viewportUnit: 'vw',
      fontViewportUnit: 'vw',
      selectorBlackList: ['ignore', 'van-image-preview'],
      minPixelValue: 1,
      mediaQuery: false,
      replace: true,
      exclude: [/\/ad\//, /\/pc\//, /\/components_px\//],
      landscape: false,
      landscapeUnit: 'vw',
      landscapeWidth: 568
    },
    'postcss-px-to-viewport': {
      unitToConvert: 'px',
      viewportWidth: 1920,
      unitPrecision: 5,
      propList: ['*'],
      viewportUnit: 'vw',
      fontViewportUnit: 'vw',
      selectorBlackList: ['ignore'],
      minPixelValue: 1,
      mediaQuery: false,
      replace: true,
      include: [/\/pc\//],
      exclude: [
        /\/pc\/styles\//,
        /\/pc\/views\/home-new\//,
        /\/pc\/views\/prop-trader\//,
        /\/pc\/views\/login\//,
        /\/pc\/views\/forgot-password\//,
        /\/components_px\//
      ],
      landscape: false,
      landscapeUnit: 'vw',
      landscapeWidth: 568
    }
  }
}
