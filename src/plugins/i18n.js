import { createI18n } from 'vue-i18n'
import { getBrowserLocale, getStoredLocale, setStoredLocale } from '@/utils/locale'
import zhCN from '@/locales/zh-CN'
import enUS from '@/locales/en-US'
import idID from '@/locales/id-ID'

// 创建一个全局 i18n 实例
let i18n

// 提供一个安全的获取翻译的函数
export function t(key) {
  if (!i18n || !i18n.global) {
    console.warn('i18n 尚未初始化，返回原始 key:', key)
    return key
  }
  return i18n.global.t(key)
}

// 支持的语言列表
export const SUPPORTED_LOCALES = {
  'zh-CN': '简体中文',
  'en-US': 'English',
  'id-ID': 'Bahasa Indonesia'
}

// 创建i18n实例
export function setupI18n(app) {
  const storedLocale = getStoredLocale()
  const browserLocale = getBrowserLocale()
  console.log('browserLocale: ', browserLocale)
  // 优先使用存储的语言,其次使用浏览器语言,最后默认英文
  const locale = storedLocale || browserLocale || 'en-US'
  i18n = createI18n({
    legacy: false, // 使用组合式API
    locale, // 设置语言
    fallbackLocale: 'en-US', // 设置回退语言
    messages: {
      zh: zhCN,
      en: enUS,
      'zh-CN': zhCN,
      'en-US': enUS,
      'id-ID': idID
    }
  })

  // 存储当前使用的语言
  setStoredLocale(locale)
  app.use(i18n)
  return i18n
}

// 导出全局 i18n 实例和安全的获取方法
export { i18n }
