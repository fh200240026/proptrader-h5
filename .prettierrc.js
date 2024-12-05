const config = {
  semi: false,
  singleQuote: true,
  printWidth: 100,
  trailingComma: 'none',
  arrowParens: 'avoid',
  endOfLine: 'auto',
  tabWidth: 2,
  useTabs: false,
  overrides: [
    {
      files: '*.scss',
      options: {
        singleQuote: false,
        parser: 'scss'
      }
    }
  ]
}

export default config 