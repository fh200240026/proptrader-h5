const LOCALE_KEY = 'user-locale'

// 获取浏览器语言设置
export function getBrowserLocale() {
  const navigatorLocale =
    navigator.languages !== undefined ? navigator.languages[0] : navigator.language

  if (!navigatorLocale) {
    return undefined
  }

  // 处理语言代码,如 'en-US' 或 'zh-CN'
  const trimmedLocale = navigatorLocale.trim().split(/-|_/)[0]
  return trimmedLocale
}

// 从localStorage获取存储的语言设置
export function getStoredLocale() {
  return localStorage.getItem(LOCALE_KEY)
}

// 将语言设置存储到localStorage
export function setStoredLocale(locale) {
  localStorage.setItem(LOCALE_KEY, locale)
}
