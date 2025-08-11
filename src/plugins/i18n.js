import { createI18n } from 'vue-i18n'
import { getBrowserLocale, getStoredLocale, setStoredLocale } from '@/utils/locale'
import zhCN from '@/locales/zh-CN'
import enUS from '@/locales/en-US'
import hiIN from '@/locales/hi-IN'
import thTH from '@/locales/th-TH'
import urPK from '@/locales/ur-PK'
import viVN from '@/locales/vi-VN'
import msMY from '@/locales/ms-MY'
import idID from '@/locales/id-ID'
import esES from '@/locales/es-ES'
import ptPT from '@/locales/pt-PT'
import arSA from '@/locales/ar-SA'
import frFR from '@/locales/fr-FR'

// 创建一个全局 i18n 实例
let i18n

// 提供一个安全的获取翻译的函数
export function t(key, params = {}) {
  if (!i18n || !i18n.global) {
    console.warn('i18n is not initialized, returning original key:', key)
    return key
  }
  try {
    return i18n.global.t(key, params)
  } catch (error) {
    return key
  }
}

// 支持的语言列表名称 - 从enums.js导入

// 创建i18n实例
export function setupI18n(app) {
  const storedLocale = getStoredLocale()
  const browserLocale = getBrowserLocale()
  // 优先使用存储的语言,其次使用浏览器语言,最后默认英文
  let locale = storedLocale || browserLocale || 'en-US'
  if (['zh', 'zh-CN'].includes(locale)) {
    locale = 'en-US'
    setStoredLocale(locale)
  }
  console.log('locale: ', locale)
  i18n = createI18n({
    legacy: false,
    allowComposition: true,
    locale, // 设置语言
    fallbackLocale: 'en-US', // 设置回退语言
    // 关闭包含 HTML 的文案警告，并对插值参数进行 HTML 转义
    warnHtmlMessage: false,
    escapeParameterHtml: true,
    messages: {
      en: enUS,
      // zh: zhCN,
      hi: hiIN,
      ms: msMY,
      th: thTH,
      ur: urPK,
      vi: viVN,
      id: idID,
      ar: arSA,
      fr: frFR,
      es: esES,
      pt: ptPT,
      // 'zh-CN': zhCN,
      'en-US': enUS,
      'hi-IN': hiIN,
      'ms-MY': msMY,
      'th-TH': thTH,
      'ur-PK': urPK,
      'vi-VN': viVN,
      'id-ID': idID,
      'ar-SA': arSA,
      'fr-FR': frFR,
      'es-ES': esES,
      'pt-PT': ptPT
    }
  })

  // 存储当前使用的语言
  setStoredLocale(locale)
  app.use(i18n)

  // 在组件中打印配置
  console.log('i18n configuration:', i18n.global.returnObjects) // 应输出 true
  console.log('Current language package:', i18n.global.messages['en-US'])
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
