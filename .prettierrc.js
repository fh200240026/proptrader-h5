const config = {
  semi: false,
  singleQuote: true,
  printWidth: 100,
  trailingComma: 'none',
  arrowParens: 'avoid',
  endOfLine: 'auto',
  tabWidth: 2,
  useTabs: false,
  proseWrap: 'always',
  overrides: [
    {
      files: '*.vue',
      options: {
        parser: 'vue'
      }
    },
    {
      files: '*.scss',
      options: {
        singleQuote: false,
        parser: 'scss'
      }
    },
    {
      files: '*.js',
      options: {
        printWidth: 100,
        proseWrap: 'always'
      }
    },
    {
      files: '*.md',
      options: {
        proseWrap: 'preserve'
      }
    }
  ]
}

export default config
