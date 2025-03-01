import { createI18n } from 'vue-i18n'
import { getBrowserLocale, getStoredLocale, setStoredLocale } from '@/utils/locale'
import zhCN from '@/locales/zh-CN'
import enUS from '@/locales/en-US'
import idID from '@/locales/id-ID'
import hiIN from '@/locales/hi-IN'
import thTH from '@/locales/th-TH'
import urPK from '@/locales/ur-PK'
import viVN from '@/locales/vi-VN'
import msMY from '@/locales/ms-MY'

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
  'zh-CN': '中文',
  'ur-PK': 'اردو',
  'hi-IN': 'हिंदी',
  'ms-MY': 'Bahasa Melayu',
  'th-TH': 'ภาษาไทย',
  'vi-VN': 'Tiếng Việt',
  'en-US': 'English'
}

// 创建i18n实例
export function setupI18n(app) {
  const storedLocale = getStoredLocale()
  const browserLocale = getBrowserLocale()
  console.log('browserLocale: ', browserLocale)
  // 优先使用存储的语言,其次使用浏览器语言,最后默认英文
  const locale = storedLocale || browserLocale || 'en-US'
  console.log('locale: ', locale)
  i18n = createI18n({
    legacy: false,
    allowComposition: true,
    locale, // 设置语言
    fallbackLocale: 'en-US', // 设置回退语言
    messages: {
      en: enUS,
      zh: zhCN,
      id: idID,
      hi: hiIN,
      ms: msMY,
      th: thTH,
      ur: urPK,
      vi: viVN,
      'zh-CN': zhCN,
      'en-US': enUS,
      'id-ID': idID,
      'hi-IN': hiIN,
      'ms-MY': msMY,
      'th-TH': thTH,
      'ur-PK': urPK,
      'vi-VN': viVN
    }
  })

  // 存储当前使用的语言
  setStoredLocale(locale)
  app.use(i18n)

  // 在组件中打印配置
  console.log('i18n 配置:', i18n.global.returnObjects) // 应输出 true
  console.log('当前语言包:', i18n.global.messages['en-US'])
  return i18n
}

// 切换语言的函数
export function setLocale(locale) {
  if (i18n && i18n.global) {
    i18n.global.locale.value = locale
    setStoredLocale(locale)
    return true
  }
  return false
}

// 导出全局 i18n 实例和安全的获取方法
export { i18n }
