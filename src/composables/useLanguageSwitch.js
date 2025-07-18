import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { setStoredLocale } from '@/utils/locale'
import { showToast } from 'vant'
// 导入所有国旗图片
import flagZhCN from '@/assets/images/flags/zh-CN@2x.png'
import flagEnUK from '@/assets/images/flags/en-UK@2x.png'
import flagHiIN from '@/assets/images/flags/hi-IN@2x.png'
import flagMsMY from '@/assets/images/flags/ms-MY@2x.png'
import flagThTH from '@/assets/images/flags/th-TH@2x.png'
import flagUrPK from '@/assets/images/flags/ur-PK@2x.png'
import flagViVN from '@/assets/images/flags/vi-VN@2x.png'
// import flagArSA from '@/assets/images/flags/ar-SA@2x.png'
import flagIdID from '@/assets/images/flags/id-ID@2x.png'
import flagArSA from '@/assets/images/flags/ar-SA@2x.png'
import flagFrFR from '@/assets/images/flags/fr-FR@2x.png'
import flagEsES from '@/assets/images/flags/es-ES@2x.png'
import flagPtPT from '@/assets/images/flags/pt-PT@2x.png'

export function useLanguageSwitch() {
  // 国旗图片映射
  const FLAGS = {
    en: flagEnUK,
    hi: flagHiIN,
    ms: flagMsMY,
    th: flagThTH,
    ur: flagUrPK,
    vi: flagViVN,
    zh: flagZhCN,
    id: flagIdID,
    ar: flagArSA,
    fr: flagFrFR,
    es: flagEsES,
    pt: flagPtPT,
    'en-US': flagEnUK,
    'hi-IN': flagHiIN,
    'ms-MY': flagMsMY,
    'th-TH': flagThTH,
    'ur-PK': flagUrPK,
    'vi-VN': flagViVN,
    'zh-CN': flagZhCN,
    'id-ID': flagIdID,
    'ar-SA': flagArSA,
    'fr-FR': flagFrFR,
    'es-ES': flagEsES,
    'pt-PT': flagPtPT
  }
  const { locale, t } = useI18n()
  const showLanguageLoadingMask = ref(false)

  // 处理语言选择
  const handleLanguageSelect = code => {
    if (code !== locale.value) {
      locale.value = code
      setStoredLocale(code)

      // 显示语言切换遮罩
      showLanguageLoadingMask.value = true
      sessionStorage.setItem('language_switching', 'true')

      setTimeout(() => {
        window.location.reload()
      }, 300)
    }
  }

  // 检查并移除遮罩层
  const checkAndRemoveLanguageMask = () => {
    if (sessionStorage.getItem('language_switching') === 'true') {
      // 不立即清除标记，而是延迟清除，确保欢迎页有机会检查标记
      setTimeout(() => {
        // 清除标记
        sessionStorage.removeItem('language_switching')
      }, 1000)

      // 显示语言切换成功的提示
      // showToast(t('MESSAGES.SUCCESS.LANGUAGE_CHANGED'))
    }
    // 确保加载遮罩不显示
    showLanguageLoadingMask.value = false
  }

  // 页面加载时检查是否需要清除遮罩
  onMounted(() => {
    checkAndRemoveLanguageMask()
  })

  return {
    FLAGS,
    showLanguageLoadingMask,
    handleLanguageSelect,
    checkAndRemoveLanguageMask
  }
}
